import { Terminal, Shield, Globe, Cpu, Key, Activity, ArrowRight, Github, BookOpen, ChevronRight, FileText, Lock, Search, Layers } from 'lucide-react';
import Link from 'next/link';
import * as motion from 'motion/react-client';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-[#FF3300] selection:text-black">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#050505]/80 backdrop-blur-md brutal-border-b">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🦞</span>
            <span className="font-chakra font-bold text-xl tracking-wider">GOSP</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-mono text-[#888888]">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#architecture" className="hover:text-white transition-colors">Architecture</Link>
            <Link href="#openclaw" className="hover:text-white transition-colors">OpenClaw</Link>
            <Link href="#docs" className="hover:text-white transition-colors">Docs</Link>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/zulfikawr/gosp" target="_blank" rel="noreferrer" className="text-[#888888] hover:text-white transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="#install" className="hidden sm:flex items-center gap-2 bg-[#FF3300] text-black px-4 py-2 font-chakra font-bold text-sm hover:bg-white transition-colors brutal-shadow brutal-shadow-hover">
              INSTALL <Terminal className="w-4 h-4" />
            </a>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 overflow-hidden brutal-border-b">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 brutal-border bg-[#050505] text-xs font-mono text-[#FF3300]">
                <span className="w-2 h-2 rounded-full bg-[#FF3300] animate-pulse"></span>
                v1.0.0 RELEASED
              </div>
              <h1 className="font-chakra text-6xl sm:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tighter uppercase">
                Unblockable <br />
                <span className="text-[#FF3300] glow-text">Search</span> <br />
                Protocol.
              </h1>
              <p className="text-[#888888] text-lg max-w-xl leading-relaxed">
                A secure, distributed alternative to centralized search APIs. Bypass data-center IP blacklists by performing search acquisition from residential IP addresses.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <a href="#install" className="flex items-center gap-2 bg-[#FF3300] text-black px-6 py-3 font-chakra font-bold text-lg hover:bg-white transition-colors brutal-shadow brutal-shadow-hover">
                  QUICK START <ArrowRight className="w-5 h-5" />
                </a>
                <a href="#docs" className="flex items-center gap-2 bg-transparent brutal-border text-white px-6 py-3 font-chakra font-bold text-lg hover:bg-[#222222] transition-colors">
                  READ DOCS <BookOpen className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            <motion.div 
              id="install"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative scroll-mt-24"
            >
              <div className="brutal-border bg-[#050505] p-1">
                <div className="flex items-center gap-2 px-4 py-2 brutal-border-b bg-[#111111]">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="ml-4 text-xs font-mono text-[#888888]">master@gosp:~</span>
                </div>
                <div className="p-6 font-mono text-sm sm:text-base leading-relaxed overflow-x-auto">
                  <div className="text-[#888888]"># 1. Install GOSP</div>
                  <div className="text-green-400">$ curl -sSL https://gosp.sh/install | bash</div>
                  <br />
                  <div className="text-[#888888]"># 2. Start the Orchestrator</div>
                  <div className="text-green-400">$ gosp master run</div>
                  <div className="text-blue-400">INFO: Master started on 0.0.0.0:443</div>
                  <div className="text-blue-400">INFO: Join Token: ghost-mountain-zebra</div>
                  <br />
                  <div className="text-[#888888]"># 3. Connect a Worker (from residential IP)</div>
                  <div className="text-green-400">$ gosp worker run --token ghost-mountain-zebra</div>
                  <div className="text-blue-400">INFO: Connected to Master. Awaiting tasks...</div>
                  <br />
                  <div className="text-[#888888]"># 4. Search the Cluster</div>
                  <div className="text-green-400">$ gosp search --query &quot;distributed systems&quot;</div>
                  <div className="text-white">...</div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 border-r-2 border-b-2 border-[#FF3300] opacity-50"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 border-l-2 border-t-2 border-[#FF3300] opacity-50"></div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="max-w-7xl mx-auto brutal-border-x brutal-border-b">
          <div className="grid md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard 
              icon={<Globe className="w-6 h-6 text-[#FF3300]" />}
              title="Distributed Architecture"
              description="Decoupled Master (Orchestrator) and Worker (Scraper) model. Run the brain in the cloud, and the hands at home."
            />
            <FeatureCard 
              icon={<Terminal className="w-6 h-6 text-[#FF3300]" />}
              title="Brave Search Parity"
              description="1:1 JSON response schema compatibility. A true drop-in replacement for paid search APIs."
            />
            <FeatureCard 
              icon={<Shield className="w-6 h-6 text-[#FF3300]" />}
              title="Advanced Stealth"
              description="TLS Fingerprinting (JA3/uTLS) and browser-grade header spoofing to bypass modern bot detection."
            />
            <FeatureCard 
              icon={<Key className="w-6 h-6 text-[#FF3300]" />}
              title="Secure by Design"
              description="Handshake secured by cryptographically verified wordlist Join Tokens and gRPC interceptors."
            />
            <FeatureCard 
              icon={<Cpu className="w-6 h-6 text-[#FF3300]" />}
              title="Service Manager CLI"
              description="Daemon-by-default background execution with profile-based management. No heavy databases required."
            />
            <FeatureCard 
              icon={<Activity className="w-6 h-6 text-[#FF3300]" />}
              title="Transparent Metadata"
              description="Opt-in detailed metrics including worker region, engine source, and latency breakdowns."
            />
          </div>
        </section>

        {/* Architecture Section */}
        <section id="architecture" className="py-32 brutal-border-b bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16">
              <h2 className="font-chakra text-4xl md:text-5xl font-bold uppercase mb-4">The Two-Tier Model</h2>
              <p className="text-[#888888] max-w-2xl text-lg">Separating intent from acquisition to ensure maximum resilience and bypass IP-based blocking.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Master Node */}
              <div className="brutal-border bg-[#050505] p-8 relative group hover:border-[#FF3300] transition-colors">
                <div className="absolute top-0 right-0 bg-[#222222] text-xs px-3 py-1 font-mono group-hover:bg-[#FF3300] group-hover:text-black transition-colors">NODE: 01</div>
                <h3 className="font-chakra text-3xl font-bold text-white mb-2">The Brain</h3>
                <div className="text-[#FF3300] font-mono text-sm mb-6">MASTER_NODE</div>
                <p className="text-[#888888] mb-8">Acts as the public-facing gateway and the network orchestrator. Runs on a VPS.</p>
                
                <ul className="space-y-4 font-mono text-sm">
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-[#FF3300] shrink-0" />
                    <span><strong className="text-white">HTTP API:</strong> Exposes a Brave Search API compatible endpoint.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-[#FF3300] shrink-0" />
                    <span><strong className="text-white">Worker Registry:</strong> Tracks connected workers, health, and region.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-[#FF3300] shrink-0" />
                    <span><strong className="text-white">Task Dispatcher:</strong> Selects the best worker to perform the search.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-[#FF3300] shrink-0" />
                    <span><strong className="text-white">Result Aggregator:</strong> Merges, deduplicates, and ranks results.</span>
                  </li>
                </ul>
              </div>

              {/* Worker Node */}
              <div className="brutal-border bg-[#050505] p-8 relative group hover:border-[#FF3300] transition-colors">
                <div className="absolute top-0 right-0 bg-[#222222] text-xs px-3 py-1 font-mono group-hover:bg-[#FF3300] group-hover:text-black transition-colors">NODE: 02..N</div>
                <h3 className="font-chakra text-3xl font-bold text-white mb-2">The Hands</h3>
                <div className="text-[#FF3300] font-mono text-sm mb-6">WORKER_NODE</div>
                <p className="text-[#888888] mb-8">Lightweight scraping services deployed on diverse network environments (Residential IPs).</p>
                
                <ul className="space-y-4 font-mono text-sm">
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-[#FF3300] shrink-0" />
                    <span><strong className="text-white">Stealth Engine:</strong> Uses JA3 TLS fingerprinting to mimic real browsers.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-[#FF3300] shrink-0" />
                    <span><strong className="text-white">Scraper Pool:</strong> Implements Google, Brave, and DuckDuckGo scrapers.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-[#FF3300] shrink-0" />
                    <span><strong className="text-white">gRPC Stream:</strong> Persistent connection bypasses firewalls (NAT) without port forwarding.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* OpenClaw Integration */}
        <section id="openclaw" className="py-32 brutal-border-b">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-3 py-1 brutal-border bg-[#FF3300]/10 text-[#FF3300] font-mono text-xs mb-6">
                USE CASE
              </div>
              <h2 className="font-chakra text-4xl md:text-5xl font-bold uppercase mb-6">
                Power AI Agents <br />For Free.
              </h2>
              <p className="text-[#888888] text-lg mb-8 leading-relaxed">
                Use GOSP to power AI agents (like OpenClaw) without paying for API keys by &quot;hijacking&quot; the Brave Search API endpoint. GOSP implements the exact same JSON schema.
              </p>
              
              <div className="space-y-6">
                <div className="brutal-border p-4 bg-[#050505]">
                  <h4 className="font-chakra font-bold text-white mb-2">1. System Redirect</h4>
                  <p className="text-sm text-[#888888] font-mono mb-2">Map the official domain to localhost in /etc/hosts:</p>
                  <code className="text-[#FF3300] text-sm">127.0.0.1 api.search.brave.com</code>
                </div>
                <div className="brutal-border p-4 bg-[#050505]">
                  <h4 className="font-chakra font-bold text-white mb-2">2. Configure Agent</h4>
                  <p className="text-sm text-[#888888] font-mono mb-2">Update OpenClaw config to use the hijacked endpoint:</p>
                  <pre className="text-sm overflow-x-auto bg-[#111111] p-4 brutal-border">
<code className="font-mono">
<span className="text-white">{`{`}</span>
<br/>
<span className="text-white">  </span><span className="text-[#FF3300]">&quot;tools&quot;</span><span className="text-white">: {`{`}</span>
<br/>
<span className="text-white">    </span><span className="text-[#FF3300]">&quot;web&quot;</span><span className="text-white">: {`{`}</span>
<br/>
<span className="text-white">      </span><span className="text-[#FF3300]">&quot;search&quot;</span><span className="text-white">: {`{`}</span>
<br/>
<span className="text-white">        </span><span className="text-[#FF3300]">&quot;enabled&quot;</span><span className="text-white">: </span><span className="text-blue-400">true</span><span className="text-white">,</span>
<br/>
<span className="text-white">        </span><span className="text-[#FF3300]">&quot;provider&quot;</span><span className="text-white">: </span><span className="text-green-400">&quot;brave&quot;</span><span className="text-white">,</span>
<br/>
<span className="text-white">        </span><span className="text-[#FF3300]">&quot;apiKey&quot;</span><span className="text-white">: </span><span className="text-green-400">&quot;gosp_free_tier&quot;</span>
<br/>
<span className="text-white">      {`}`}</span>
<br/>
<span className="text-white">    {`}`}</span>
<br/>
<span className="text-white">  {`}`}</span>
<br/>
<span className="text-white">{`}`}</span>
</code>
                  </pre>
                </div>
              </div>
            </div>
            
            <div className="relative h-full min-h-[400px] brutal-border bg-[#050505] p-8 flex flex-col justify-center overflow-hidden">
              {/* Abstract visualization of the hijack */}
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at center, #FF3300 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              
              <div className="relative z-10 flex flex-col items-center gap-8">
                <div className="brutal-border bg-[#111111] px-6 py-3 font-mono text-sm text-white w-full text-center">
                  OpenClaw Agent
                </div>
                
                <div className="flex flex-col items-center gap-2">
                  <div className="h-12 w-px bg-dashed border-l-2 border-dashed border-[#888888]"></div>
                  <div className="text-xs font-mono text-[#888888] bg-[#050505] px-2">GET api.search.brave.com</div>
                  <div className="h-12 w-px bg-dashed border-l-2 border-dashed border-[#888888]"></div>
                </div>
                
                <div className="brutal-border border-[#FF3300] bg-[#FF3300]/10 px-6 py-4 font-mono text-sm text-white w-full text-center relative">
                  <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#FF3300] flex items-center justify-center text-black text-xs font-bold">X</div>
                  /etc/hosts Redirect
                </div>
                
                <div className="flex flex-col items-center gap-2">
                  <div className="h-12 w-px bg-dashed border-l-2 border-dashed border-[#FF3300]"></div>
                  <div className="text-xs font-mono text-[#FF3300] bg-[#050505] px-2">127.0.0.1:443</div>
                  <div className="h-12 w-px bg-dashed border-l-2 border-dashed border-[#FF3300]"></div>
                </div>
                
                <div className="brutal-border bg-white text-black px-6 py-3 font-chakra font-bold text-lg w-full text-center brutal-shadow">
                  GOSP Master
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Documentation Section */}
        <section id="docs" className="py-32 brutal-border-b bg-[#050505]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16 text-center">
              <h2 className="font-chakra text-4xl md:text-5xl font-bold uppercase mb-4">Documentation</h2>
              <p className="text-[#888888] max-w-2xl mx-auto text-lg">Dive deeper into the GOSP ecosystem and protocol specifications.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <DocCard 
                icon={<Layers className="w-6 h-6 text-[#FF3300]" />}
                title="Architecture Overview"
                description="How the distributed protocol works, the two-tier model, and data flow lifecycle."
                link="docs/architecture.md"
              />
              <DocCard 
                icon={<Terminal className="w-6 h-6 text-[#FF3300]" />}
                title="CLI Reference"
                description="Detailed usage of master, worker, and search commands with the Service Manager."
                link="docs/commands.md"
              />
              <DocCard 
                icon={<Lock className="w-6 h-6 text-[#FF3300]" />}
                title="Security & Protocol"
                description="mTLS, Join Token technical details, and the advanced stealth layer."
                link="docs/security.md"
              />
              <DocCard 
                icon={<FileText className="w-6 h-6 text-[#FF3300]" />}
                title="API Specification"
                description="Brave Search API compatibility, endpoints, and Metadata flags."
                link="docs/api.md"
              />
              <DocCard 
                icon={<Search className="w-6 h-6 text-[#FF3300]" />}
                title="Scraping Engines"
                description="How Google, Brave, and DuckDuckGo are handled by the worker pool."
                link="docs/scraping.md"
              />
              <DocCard 
                icon={<Cpu className="w-6 h-6 text-[#FF3300]" />}
                title="OpenClaw Integration"
                description="Use GOSP as a free Brave Search API replacement for AI agents."
                link="docs/openclaw.md"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#050505] py-12 brutal-border-t">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl opacity-50 grayscale">🦞</span>
            <span className="font-chakra font-bold text-xl tracking-wider text-[#888888]">GOSP</span>
          </div>
          <div className="text-[#888888] text-sm font-mono text-center md:text-left">
            Licensed under MIT. A secure, distributed, and unblockable search protocol.
          </div>
          <div className="flex gap-6 text-sm font-mono text-[#888888]">
            <a href="https://github.com/zulfikawr/gosp" className="hover:text-white transition-colors">GitHub</a>
            <a href="#docs" className="hover:text-white transition-colors">Documentation</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 brutal-border-r brutal-border-b bg-[#050505] hover:bg-[#0a0a0a] transition-colors group">
      <div className="mb-6 p-3 brutal-border inline-block bg-[#111111] group-hover:bg-[#FF3300]/10 transition-colors">
        {icon}
      </div>
      <h3 className="font-chakra text-xl font-bold text-white mb-3 uppercase">{title}</h3>
      <p className="text-[#888888] font-mono text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function DocCard({ icon, title, description, link }: { icon: React.ReactNode, title: string, description: string, link: string }) {
  return (
    <a href={`#${link}`} className="block p-6 brutal-border bg-[#050505] hover:border-[#FF3300] transition-colors group">
      <div className="flex items-start gap-4">
        <div className="p-2 bg-[#111111] brutal-border group-hover:bg-[#FF3300]/10 transition-colors">
          {icon}
        </div>
        <div>
          <h3 className="font-chakra text-lg font-bold text-white mb-2 uppercase group-hover:text-[#FF3300] transition-colors flex items-center gap-2">
            {title} <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
          </h3>
          <p className="text-[#888888] font-mono text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </a>
  );
}
