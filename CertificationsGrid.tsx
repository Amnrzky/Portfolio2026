import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Award, Grid, ShieldAlert, Cpu, HeartHandshake, Eye, ArrowUpRight } from 'lucide-react';
import { Certification } from '../types';

interface CertificationsGridProps {
  certs: Certification[];
}

export default function CertificationsGrid({ certs }: CertificationsGridProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeProviderGroup, setActiveProviderGroup] = useState<'All' | 'BSN' | 'Anthropic' | 'Google' | 'Others'>('All');

  // Groups definitions helper
  const getProviderCategory = (provider: string): 'BSN' | 'Anthropic' | 'Google' | 'Others' => {
    const provUpper = provider.toUpperCase();
    if (provUpper.includes('BSN') || provUpper.includes('STANDARDIZATION')) return 'BSN';
    if (provUpper.includes('ANTHROPIC')) return 'Anthropic';
    if (provUpper.includes('GOOGLE')) return 'Google';
    return 'Others';
  };

  const filteredCerts = useMemo(() => {
    return certs.filter((cert) => {
      const matchesSearch = cert.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            cert.provider.toLowerCase().includes(searchTerm.toLowerCase());
      
      const pCat = getProviderCategory(cert.provider);
      const matchesGroup = activeProviderGroup === 'All' || pCat === activeProviderGroup;

      return matchesSearch && matchesGroup;
    });
  }, [certs, searchTerm, activeProviderGroup]);

  // Provider icon generator helper
  const getProviderIcon = (prov: string) => {
    const cat = getProviderCategory(prov);
    switch (cat) {
      case 'BSN':
        return <ShieldAlert className="w-5 h-5 text-emerald-400" />;
      case 'Anthropic':
        return <Cpu className="w-5 h-5 text-cyber-purple" />;
      case 'Google':
        return <Award className="w-5 h-5 text-cyber-blue" />;
      case 'Others':
      default:
        return <HeartHandshake className="w-5 h-5 text-pink-400" />;
    }
  };

  const getProviderGlow = (prov: string) => {
    const cat = getProviderCategory(prov);
    switch (cat) {
      case 'BSN': return 'hover:shadow-emerald-500/5 hover:border-emerald-500/20';
      case 'Anthropic': return 'hover:shadow-cyber-purple/5 hover:border-cyber-purple/20';
      case 'Google': return 'hover:shadow-cyber-blue/5 hover:border-cyber-blue/20';
      default: return 'hover:shadow-pink-500/5 hover:border-pink-500/20';
    }
  };

  return (
    <div className="space-y-6" id="certifications-search-section">
      {/* Search & Provider Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between pb-4 border-b border-white/5">
        
        {/* Search input field */}
        <div className="relative w-full md:max-w-xs">
          <input
            type="text"
            placeholder="Search credential or license..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-lg bg-white/[0.03] border border-white/10 focus:border-cyber-purple focus:outline-none transition-all duration-300 text-gray-200 placeholder-gray-500 font-mono"
            aria-label="Search Certifications"
            id="cert-search-input"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
        </div>

        {/* Categories Tab selectors */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto overflow-x-auto select-none">
          {(['All', 'BSN', 'Anthropic', 'Google', 'Others'] as const).map((group) => (
            <button
              key={group}
              onClick={() => setActiveProviderGroup(group)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-300 cursor-pointer ${
                activeProviderGroup === group
                  ? 'bg-cyber-purple text-white shadow-md shadow-cyber-purple/15 font-semibold'
                  : 'bg-white/[0.02] border border-white/5 text-gray-400 hover:text-white hover:border-white/15'
              }`}
              id={`cert-group-${group}`}
            >
              {group === 'All' ? 'ALL CREDENTIALS' : group.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of credential cards */}
      {filteredCerts.length > 0 ? (
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, index) => (
              <motion.div
                key={cert.name}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.4) }}
                className={`p-5 rounded-xl bg-gray-950/50 border border-white/5 flex gap-4 transition-all duration-300 relative overflow-hidden group shadow-md ${getProviderGlow(cert.provider)}`}
                id={`cert-card-${index}`}
              >
                {/* Visual spot background accent */}
                <div className="absolute top-0 right-0 w-20 h-20 -mr-6 -mt-6 bg-radial from-white/[0.01] to-transparent pointer-events-none group-hover:scale-110 transition-transform duration-500" />

                {/* Left circular provider visual */}
                <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-lg bg-white/[0.02] border border-white/5 group-hover:bg-white/[0.04] transition-all">
                  {getProviderIcon(cert.provider)}
                </div>

                {/* Right detailed layout */}
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[9px] text-gray-500 uppercase font-semibold tracking-wide block mb-1">
                      {cert.provider}
                    </span>
                    <h4 className="font-display font-medium text-xs sm:text-sm text-gray-100 leading-snug group-hover:text-white group-hover:translate-x-0.5 transition-all duration-300">
                      {cert.name}
                    </h4>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4 pt-2 border-t border-white/5">
                    <span className="font-mono text-[10px] text-cyber-blue font-semibold">
                      VERIFIED // {cert.year}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[9px] text-gray-500 group-hover:text-cyber-purple transition-all">
                      LICENSED
                      <ArrowUpRight className="w-2.5 h-2.5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="text-center py-16 rounded-xl border border-dashed border-white/5" id="cert-not-found-banner">
          <p className="font-mono text-sm text-gray-500">NO MATCHING DIGITAL CREDENTIALS FOUND</p>
          <button 
            onClick={() => { setSearchTerm(''); setActiveProviderGroup('All'); }}
            className="mt-3 px-4 py-2 font-mono text-xs text-cyber-purple border border-cyber-purple/20 bg-cyber-purple/5 hover:bg-cyber-purple/10 rounded-lg transition-all"
          >
            RESET CORE SELECTOR
          </button>
        </div>
      )}
    </div>
  );
}
