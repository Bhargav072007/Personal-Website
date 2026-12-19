import { motion } from "framer-motion";
import { Mail, Linkedin, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-28 border-y border-border">
      <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass glass-panel rounded-lg px-6 py-12 lg:px-12"
        >
          <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4">
            Get in touch
          </p>
          <h2 className="font-serif font-normal text-3xl lg:text-4xl tracking-tight text-foreground mb-4">
            Let's <span className="font-serif italic text-saffron">connect</span>
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed mb-10 max-w-lg mx-auto">
            I'm always open to conversations around research, technology, social impact, startups,
            and building things that matter.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:m.sribhargav2007@gmail.com">
              <Button
                size="lg"
                variant="secondary"
                className="gap-2 font-medium"
              >
                <Mail className="w-4 h-4" /> Email me<span className="sr-only">: m.sribhargav2007@gmail.com</span>
              </Button>
            </a>
            <a
              href="https://www.linkedin.com/in/bhargav-malluvajhula/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                variant="outline"
                className="gap-2 font-medium"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </Button>
            </a>
            <a
              href="/assets/resume/updated-resume.pdf"
              target="_blank"
              rel="noopener"
            >
              <Button
                size="lg"
                variant="outline"
                className="gap-2 font-medium"
              >
                <FileText className="w-4 h-4" /> View résumé<span className="sr-only"> (PDF, opens in a new tab)</span>
              </Button>
            </a>
            <a href="/assets/resume/updated-resume.pdf" download="Bhargav-Malluvajhula-Resume.pdf">
              <Button size="lg" variant="ghost" className="gap-2 font-medium">
                Download résumé (PDF)
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
