import { useState, useEffect, useCallback } from 'react';

// ASCII Art Logo for AE
const ASCII_LOGO = `
    ███████╗ ████████╗
   ██╔═══██╗██╔══════╝
   █████████║█████╗   
   ██╔═══██║██╔══╝   
   ██║   ██║████████╗
   ╚═╝   ╚═╝╚═══════╝
   ══════════════════
   THE KERNEL ARCHITECT
`;

const BOOT_SEQUENCE = [
  { time: '0.000000', text: 'Linux version 6.14.0-ae-hardened (gcc version 15.2.1)' },
  { time: '0.000142', text: 'Command line: BOOT_IMAGE=/vmlinuz-ae root=/dev/nvme0n1p2 quiet loglevel=3' },
  { time: '0.120891', text: 'BIOS-provided physical RAM map:' },
  { time: '0.120893', text: '  BIOS-e820: [mem 0x0000000000000000-0x000000000009ffff] usable' },
  { time: '0.254102', text: 'NX (Execute Disable) protection: active' },
  { time: '0.312445', text: 'SMBIOS 3.7.0 present.' },
  { time: '0.420690', text: 'AE_OS initializing...' },
  { time: '0.512334', text: 'Initializing cgroup subsys cpuset' },
  { time: '0.623001', text: 'Kernel hardening: KASLR enabled, SMEP/SMAP active' },
  { time: '0.734521', text: 'Post-quantum cryptography module: CRYSTALS-Kyber loaded' },
  { time: '0.880015', text: 'User: AE detected. Status: Root. Age: 15.' },
  { time: '0.991247', text: 'Initializing security subsystems...' },
  { time: '1.042810', text: 'NixOS configuration hash: 7f3a91bc2e...' },
  { time: '1.102394', text: 'Welcome to 2026, where privacy is a privilege, not a right.' },
];

// Boot sequence component
function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [visibleLines, setVisibleLines] = useState<number>(0);

  useEffect(() => {
    if (visibleLines < BOOT_SEQUENCE.length) {
      const timeout = setTimeout(() => {
        setVisibleLines(v => v + 1);
      }, 80);
      return () => clearTimeout(timeout);
    } else {
      const completeTimeout = setTimeout(onComplete, 500);
      return () => clearTimeout(completeTimeout);
    }
  }, [visibleLines, onComplete]);

  return (
    <div className="font-mono text-sm leading-relaxed">
      {BOOT_SEQUENCE.slice(0, visibleLines).map((line, idx) => (
        <div 
          key={idx} 
          className="boot-line"
          style={{ animationDelay: `${idx * 0.05}s` }}
        >
          <span className="text-[#555555]">[</span>
          <span className="text-[#00aa2a]">{line.time.padStart(10, ' ')}</span>
          <span className="text-[#555555]">]</span>
          <span className="text-[#00ff41]"> {line.text}</span>
        </div>
      ))}
      {visibleLines < BOOT_SEQUENCE.length && (
        <span className="cursor-blink text-[#00ff41]">█</span>
      )}
    </div>
  );
}

// Section component
function Section({ title, children, delay = 0 }: { title: string; children: React.ReactNode; delay?: number }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  if (!isVisible) return null;

  return (
    <div className="mb-8 boot-line" style={{ animationDelay: '0.1s' }}>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[#555555]">/*</span>
        <span className="text-[#ff8c00] font-bold">{title}</span>
        <span className="text-[#555555]">*/</span>
      </div>
      <div className="pl-4 border-l-2 border-[#333333]">
        {children}
      </div>
    </div>
  );
}

// Link component
function TerminalLink({ href, children, variant = 'default' }: { href: string; children: React.ReactNode; variant?: 'default' | 'danger' }) {
  const colorClass = variant === 'danger' ? 'text-[#ff0000]' : 'text-[#00ff41]';
  
  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${colorClass} link-hover px-1 underline underline-offset-2`}
    >
      {children}
    </a>
  );
}

// Main content after boot
function MainContent() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setShowContent(true), 200);
    return () => clearTimeout(timeout);
  }, []);

  if (!showContent) return null;

  return (
    <div className="space-y-6">
      {/* ASCII Logo */}
      <div className="text-center mb-8">
        <pre className="ascii-art text-[#00ff41] text-glow inline-block text-xs sm:text-sm">
          {ASCII_LOGO}
        </pre>
      </div>

      {/* Divider */}
      <div className="border-t terminal-divider my-6"></div>

      {/* WHOAMI Section */}
      <Section title="WHOAMI" delay={100}>
        <div className="space-y-2 text-sm">
          <p><span className="text-[#555555]">$</span> <span className="text-[#ff8c00]">nick</span> <span className="text-[#555555]">=</span> <span className="text-[#00ff41]">"AE"</span></p>
          <p><span className="text-[#555555]">$</span> <span className="text-[#ff8c00]">role</span> <span className="text-[#555555]">=</span> <span className="text-[#00ff41]">"Systems Researcher / Script-kiddie evolved into Engineer"</span></p>
          <p><span className="text-[#555555]">$</span> <span className="text-[#ff8c00]">age</span> <span className="text-[#555555]">=</span> <span className="text-[#00ff41]">15</span> <span className="text-[#555555]">// Wunderkind status: confirmed</span></p>
          <p><span className="text-[#555555]">$</span> <span className="text-[#ff8c00]">stack</span> <span className="text-[#555555]">=</span> <span className="text-[#00ff41]">["C", "Rust (2026 edition)", "NixOS", "Kernel hacking"]</span></p>
          <p><span className="text-[#555555]">$</span> <span className="text-[#ff8c00]">status</span> <span className="text-[#555555]">=</span> <span className="text-[#00ff41]">"Building the future, one syscall at a time"</span></p>
        </div>
      </Section>

      {/* The Vault Section */}
      <Section title="THE VAULT :: Projects" delay={300}>
        <div className="space-y-4 text-sm">
          <div className="bg-[#111111] p-4 border border-[#333333]">
            <div className="flex items-start gap-2">
              <span className="text-[#ff8c00]">▓</span>
              <div>
                <p className="text-[#00ff41] font-bold">SnippetVault</p>
                <p className="text-[#555555] text-xs mt-1">// Secure code storage. My personal digital bunker for snippets.</p>
                <p className="text-[#555555] text-xs">// Encrypted. Audited. Paranoid by design.</p>
                <p className="mt-2">
                  <span className="text-[#555555]">→</span> <TerminalLink href="https://github.com/wrgdbtry/SnippetVault">github.com/wrgdbtry/SnippetVault</TerminalLink>
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Nodes :: Contacts */}
      <Section title="NODES :: Contacts" delay={500}>
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3">
            <span className="text-[#5865F2]">[DISCORD]</span>
            <span className="text-[#00ff41]">sup31</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#0088cc]">[TELEGRAM]</span>
            <TerminalLink href="https://t.me/meowowoa">t.me/meowowoa</TerminalLink>
            <span className="text-[#555555] text-xs">[PHOTOGRAPHY_SUBSYSTEM]</span>
          </div>
          <p className="text-[#555555] text-xs mt-2">// AE sees the world not only in binary code</p>
        </div>
      </Section>

      {/* The Matrix :: External Feed */}
      <Section title="THE MATRIX :: External Feed" delay={700}>
        <div className="space-y-4 text-sm">
          <div>
            <p className="text-[#ff8c00] mb-2">/* OS & Hardware News */</p>
            <div className="space-y-1 pl-4">
              <p><span className="text-[#555555]">├──</span> <TerminalLink href="https://phoronix.com">Phoronix</TerminalLink> <span className="text-[#555555]">// Linux & Hardware benchmarks</span></p>
              <p><span className="text-[#555555]">└──</span> <TerminalLink href="https://lwn.net">LWN.net</TerminalLink> <span className="text-[#555555]">// Kernel development news</span></p>
            </div>
          </div>
          
          <div>
            <p className="text-[#ff8c00] mb-2">/* CyberSec Intelligence */</p>
            <div className="space-y-1 pl-4">
              <p><span className="text-[#555555]">├──</span> <TerminalLink href="https://thehackernews.com">The Hacker News</TerminalLink> <span className="text-[#555555]">// Threat intel & vulns</span></p>
              <p><span className="text-[#555555]">└──</span> <TerminalLink href="https://ctftime.org">CTFtime</TerminalLink> <span className="text-[#555555]">// Capture The Flag events</span></p>
            </div>
          </div>

          <div>
            <p className="text-[#ff0000] mb-2">/* 2026 PRIORITY :: Post-Quantum Era */</p>
            <div className="space-y-1 pl-4">
              <p><span className="text-[#555555]">├──</span> <span className="text-[#00ff41]">NIST PQC Standards</span> <span className="text-[#555555]">// CRYSTALS-Kyber, CRYSTALS-Dilithium</span></p>
              <p><span className="text-[#555555]">├──</span> <span className="text-[#00ff41]">AI Kernel Vulnerabilities</span> <span className="text-[#555555]">// Neural subsystem exploits</span></p>
              <p><span className="text-[#555555]">└──</span> <span className="text-[#00ff41]">Quantum-Resistant TLS 1.4</span> <span className="text-[#555555]">// The new standard</span></p>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <div className="border-t terminal-divider pt-6 mt-8">
        <div className="text-center text-xs text-[#555555]">
          <p>/* EOF */</p>
          <p className="mt-2">
            <span className="text-[#00ff41]">root@ae-kernel</span>
            <span className="text-[#555555]">:</span>
            <span className="text-[#0088ff]">~</span>
            <span className="text-[#555555]"># </span>
            <span className="text-[#00ff41]">uptime</span>
            <span className="text-[#555555]"> → </span>
            <span className="text-[#00ff41]">15 years, building systems</span>
          </p>
          <p className="mt-4 text-[#333333]">
            ═══════════════════════════════════════════════════
          </p>
          <p className="mt-2">
            "In a world of abstractions, I speak to the metal."
          </p>
          <p className="mt-2 text-[#00aa2a]">
            © 2026 AE :: All syscalls reserved
          </p>
        </div>
      </div>
    </div>
  );
}

export function App() {
  const [bootComplete, setBootComplete] = useState(false);

  const handleBootComplete = useCallback(() => {
    setBootComplete(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-[#00ff41] p-4 sm:p-8 font-mono">
      {/* CRT Overlay */}
      <div className="crt-overlay"></div>
      
      {/* Main Terminal Window */}
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Terminal Header */}
        <div className="bg-[#1a1a1a] border border-[#333333] rounded-t-lg p-2 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
            <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
          </div>
          <div className="flex-1 text-center text-xs text-[#555555]">
            ae@kernel-architect: ~/identity
          </div>
        </div>
        
        {/* Terminal Body */}
        <div className="bg-[#0d0d0d] border-x border-b border-[#333333] rounded-b-lg p-4 sm:p-6 min-h-[80vh]">
          {/* Boot Sequence */}
          {!bootComplete && <BootSequence onComplete={handleBootComplete} />}
          
          {/* Main Content */}
          {bootComplete && <MainContent />}
        </div>
      </div>
    </div>
  );
}
