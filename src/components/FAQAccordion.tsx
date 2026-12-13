import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import type { FAQ } from "../data/types";

export function FAQAccordion({ items }: { items: Pick<FAQ, "id" | "question" | "answer">[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const prefix = useId();
  return (
    <div className="faq-accordion">
      {items.map((item) => (
        <div className={`faq-item ${open === item.id ? "is-open" : ""}`} key={item.id}>
          <h3>
            <button
              id={`${prefix}-trigger-${item.id}`}
              aria-expanded={open === item.id}
              aria-controls={`${prefix}-panel-${item.id}`}
              onClick={() => setOpen(open === item.id ? null : item.id)}
            >
              {item.question}
              {open === item.id ? <Minus size={18} /> : <Plus size={18} />}
            </button>
          </h3>
          <AnimatePresence initial={false}>
            {open === item.id && (
              <motion.div
                id={`${prefix}-panel-${item.id}`}
                role="region"
                aria-labelledby={`${prefix}-trigger-${item.id}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="faq-answer"
              >
                <p>{item.answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
