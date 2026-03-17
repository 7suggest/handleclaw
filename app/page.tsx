"use client";

import Link from "next/link";
import {
  ArrowRight,
  Zap,
  Shield,
  Server,
  Activity,
  Terminal,
  ChevronRight,
  CheckCircle2,
  Code,
  Lock,
  Layers,
  Globe,
  Command,
} from "lucide-react";
import { MonitorPlay } from "lucide-react";
import { Button, Card, FAQItem } from "@/components/ui";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-zinc-50">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-red-600 opacity-20 blur-[100px]"></div>

        <div className="container relative mx-auto px-4 md:px-6 flex flex-col items-center text-center">
          <div className="inline-flex items-center rounded-full border border-red-600/30 bg-red-600/10 px-3 py-1 text-sm font-medium text-red-500 mb-8">
            <Zap className="h-4 w-4 mr-2" /> OpenClaw AI Agent Management
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl">
            Deploy & Secure your <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">
              OpenClaw Agents
            </span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl">
            Premium installation, security hardening, custom skill development,
            and 24/7 monitoring for your AI workforce.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/login" className="w-full sm:w-auto">
              <Button className="h-12 px-8 text-base w-full">
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/pricing" className="w-full sm:w-auto">
              <Button variant="outline" className="h-12 px-8 text-base w-full">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Bento Grid Services Section */}
      <section className="py-20 bg-zinc-950 relative border-t border-zinc-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Enterprise-Grade Operations
            </h2>
            <p className="text-zinc-400 max-w-2xl">
              Everything you need to run OpenClaw agents securely in production.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-2 p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Server className="w-32 h-32 text-red-500" />
              </div>
              <Terminal className="h-8 w-8 text-red-500 mb-6" />
              <h3 className="text-2xl font-bold mb-3">Standard Installation</h3>
              <p className="text-zinc-400 mb-6 max-w-md">
                Flawless deployment of OpenClaw agents to your preferred
                environment. Cloud or local, we configure the dependencies,
                environments, and base configurations.
              </p>

              <div className="bg-black border border-zinc-800 rounded-lg p-4 font-mono text-sm text-red-500/80 mt-auto relative z-10">
                <p className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-1 text-zinc-600" />{" "}
                  claw-installer init --env=production
                </p>
                <p className="text-zinc-500 mt-1">
                  [i] Bootstrapping environment...
                </p>
                <p className="text-zinc-500">
                  [✓] Agent container deployed successfully.
                </p>
              </div>
            </Card>

            <Card className="p-8">
              <Shield className="h-8 w-8 text-orange-400 mb-6" />
              <h3 className="text-xl font-bold mb-3">Hardened Security</h3>
              <p className="text-zinc-400 mb-6 text-sm">
                Military-grade isolation. We configure Tailscale VPNs,
                firewalls, and strict RBAC to ensure your agents only access
                what they should.
              </p>
              <ul className="space-y-2 mt-auto">
                {[
                  "Network Isolation",
                  "Secrets Management",
                  "Audit Logging",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center text-sm text-zinc-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-orange-400 mr-2" />{" "}
                    {item}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-8">
              <Code className="h-8 w-8 text-red-500 mb-6" />
              <h3 className="text-xl font-bold mb-3">Custom Skills</h3>
              <p className="text-zinc-400 text-sm">
                Python-based custom integrations. We build specialized tools for
                your agent to interact with your internal APIs and databases.
              </p>
            </Card>

            <Card className="md:col-span-2 p-8 flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <Activity className="h-8 w-8 text-red-500 mb-6" />
                <h3 className="text-2xl font-bold mb-3">24/7 Monitoring</h3>
                <p className="text-zinc-400">
                  Proactive uptime monitoring and log analysis. If your agent
                  encounters an error or goes offline, our systems automatically
                  attempt recovery and notify your team.
                </p>
              </div>
              <div className="w-full md:w-64 bg-zinc-950 border border-zinc-800 rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-medium">Agent Status</span>
                  <span className="flex items-center text-xs text-red-500 bg-red-600/10 px-2 py-1 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-red-500 mr-1 animate-pulse"></span>{" "}
                    Online
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-zinc-500">CPU</span>
                      <span className="text-zinc-300">12%</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-red-600 w-[12%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-zinc-500">Memory</span>
                      <span className="text-zinc-300">1.4GB</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-red-600 w-[45%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Deep Dive / How It Works Section */}
      <section className="py-24 bg-zinc-900/30 border-t border-zinc-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              How HandleClaw Works
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              From bare metal to an autonomous, securely isolated AI workforce
              in three simple steps.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[1px] bg-gradient-to-r from-transparent via-red-600/30 to-transparent -z-10"></div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(239,68,68,0.1)] relative z-10">
                <Server className="h-8 w-8 text-zinc-300" />
              </div>
              <h3 className="text-xl font-bold mb-3">1. Assessment</h3>
              <p className="text-zinc-400 text-sm">
                We analyze your infrastructure—whether AWS, GCP, or on-prem—and
                design the optimal agent architecture and permission boundaries.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-zinc-900 border border-red-600/50 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(239,68,68,0.2)] relative z-10">
                <Command className="h-8 w-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">2. Deployment</h3>
              <p className="text-zinc-400 text-sm">
                Our engineers execute the OpenClaw installation, apply OS-level
                hardening, set up networking tunnels, and configure basic
                skills.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(239,68,68,0.1)] relative z-10">
                <MonitorPlay className="h-8 w-8 text-zinc-300" />
              </div>
              <h3 className="text-xl font-bold mb-3">3. Handover & Monitor</h3>
              <p className="text-zinc-400 text-sm">
                You receive the dashboard keys. We remain in the background
                providing 24/7 uptime monitoring and critical security patching.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Feature Section */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-sm font-medium text-orange-400 mb-6">
                <Shield className="h-4 w-4 mr-2" /> Zero-Trust Architecture
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
                We lock down OpenClaw so it can't bite back.
              </h2>
              <p className="text-zinc-400 mb-8 text-lg">
                Open source AI agents are highly capable, but out-of-the-box
                they often possess dangerous privileges. We wrap your OpenClaw
                agents in a strict sandbox.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="mt-1 bg-zinc-900 p-2 rounded-lg border border-zinc-800 h-fit">
                    <Layers className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">
                      Docker & cgroups Isolation
                    </h4>
                    <p className="text-sm text-zinc-500">
                      Agents are restricted to predefined CPU/Memory limits to
                      prevent resource exhaustion attacks or runaway logic
                      loops.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 bg-zinc-900 p-2 rounded-lg border border-zinc-800 h-fit">
                    <Globe className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">
                      Tailscale VPC Integration
                    </h4>
                    <p className="text-sm text-zinc-500">
                      No open inbound ports. Your agents connect exclusively
                      through an encrypted peer-to-peer mesh network.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 w-full">
              <Card className="p-0 overflow-hidden border-zinc-800 shadow-2xl relative">
                <div className="absolute top-0 right-0 p-4 opacity-50">
                  <Lock className="w-16 h-16 text-zinc-800" />
                </div>
                <div className="bg-zinc-900 px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  <span className="text-xs text-zinc-500 font-mono">
                    handleclaw-security-policy.yaml
                  </span>
                </div>
                <div className="p-6 font-mono text-sm overflow-x-auto text-zinc-300">
                  <pre>
                    <code>
                      <span className="text-purple-400">version:</span>{" "}
                      <span className="text-green-400">'3.8'</span>
                      <br />
                      <span className="text-purple-400">services:</span>
                      <br />
                      <span className="text-blue-400">openclaw-agent:</span>
                      <br />
                      <span className="text-purple-400">image:</span>{" "}
                      <span className="text-green-400">
                        openclaw/core:latest
                      </span>
                      <br />
                      <span className="text-zinc-500">
                        # HandleClaw Resource Restrictions
                      </span>
                      <br />
                      <span className="text-purple-400">deploy:</span>
                      <br />
                      <span className="text-purple-400">resources:</span>
                      <br />
                      <span className="text-purple-400">limits:</span>
                      <br />
                      <span className="text-purple-400">cpus:</span>{" "}
                      <span className="text-orange-400">'2.0'</span>
                      <br />
                      <span className="text-purple-400">memory:</span>{" "}
                      <span className="text-orange-400">4G</span>
                      <br />
                      <span className="text-zinc-500">
                        # HandleClaw Network Isolation
                      </span>
                      <br />
                      <span className="text-purple-400">networks:</span>
                      <br />
                      <span className="text-purple-400">internal_mesh:</span>
                      <br />
                      <span className="text-purple-400">
                        ipv4_address:
                      </span>{" "}
                      <span className="text-green-400">100.82.x.x</span>
                      <br />
                      <span className="text-purple-400">cap_drop:</span>
                      <br />
                      <span className="text-zinc-300">-</span>{" "}
                      <span className="text-green-400">ALL</span>
                      <br />
                      <span className="text-purple-400">read_only:</span>{" "}
                      <span className="text-orange-400">true</span>
                    </code>
                  </pre>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-zinc-900/30 border-t border-zinc-900">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-zinc-400">
              Everything you need to know about our OpenClaw management
              services.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              {
                q: "Do I need to host the agent on my own hardware?",
                a: "No. We can deploy OpenClaw to your existing cloud infrastructure (AWS, GCP, Azure), your on-premise hardware, or we can provide managed hosting options depending on your security requirements.",
              },
              {
                q: "What is included in the $50 Standard Setup?",
                a: "The standard setup includes a complete review of your environment, deploying the OpenClaw container, setting up the Tailscale VPN for secure access, mapping one custom Python skill, and a 30-minute handover call.",
              },
              {
                q: "How do custom skills work?",
                a: "OpenClaw agents can use Python scripts as tools. If you need your agent to query your specific Postgres database, push messages to Slack, or interact with a proprietary API, our engineers will write, test, and inject that custom skill directly into the agent.",
              },
              {
                q: "What happens if the agent crashes?",
                a: "Our 24/7 monitoring service detects container failures and logic crashes within seconds. Automated systems will attempt a secure restart. If the issue persists, our on-call engineers are notified immediately and will patch the deployment.",
              },
            ].map((faq, index) => (
              <FAQItem key={index} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-32 relative overflow-hidden bg-zinc-950 border-t border-zinc-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-zinc-950 to-zinc-950"></div>
        <div className="container relative mx-auto px-4 md:px-6 text-center max-w-3xl">
          <Terminal className="h-12 w-12 text-red-500 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Ready to provision your agent?
          </h2>
          <p className="text-xl text-zinc-400 mb-10">
            Join forward-thinking engineering teams deploying secure, robust AI
            agents to automate their backend workflows.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login" className="w-full sm:w-auto">
              <Button className="h-14 px-8 text-lg w-full">
                Get Started Now
              </Button>
            </Link>
            <Link href="/pricing" className="w-full sm:w-auto">
              <Button variant="outline" className="h-14 px-8 text-lg w-full">
                Review Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
