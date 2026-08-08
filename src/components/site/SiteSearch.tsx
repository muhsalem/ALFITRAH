import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { searchSite, SITE_INDEX } from "@/lib/site-index";

export function SiteSearch({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const isAr = lang === "ar";
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => (query ? searchSite(query) : SITE_INDEX.slice(0, 8)), [query]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof results>();
    for (const r of results) {
      const arr = map.get(r.group) ?? [];
      arr.push(r);
      map.set(r.group, arr);
    }
    return [...map.entries()];
  }, [results]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label={isAr ? "ابحث في الموقع" : "Search the site"}
        className="w-9 h-9 rounded-full border border-border/60 flex items-center justify-center hover:border-gold/60 transition"
      >
        <Search className="w-4 h-4" />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="overflow-hidden p-0">
          <DialogTitle className="sr-only">{isAr ? "بحث" : "Search"}</DialogTitle>
          <Command shouldFilter={false} dir={isAr ? "rtl" : "ltr"} className={isAr ? "font-arabic" : ""}>
          <CommandInput
            value={query}
            onValueChange={setQuery}
            placeholder={isAr ? "ابحث عن صفحة… (الطهارة، السيرة، الشبهات)" : "Search pages…"}
          />
          <CommandList>
            <CommandEmpty>{isAr ? "لا نتائج — جرّب كلمة أخرى." : "No results."}</CommandEmpty>
            {grouped.map(([group, items]) => (
              <CommandGroup key={group} heading={group}>
                {items.map((item) => (
                  <CommandItem
                    key={item.href}
                    value={`${item.title} ${item.href}`}
                    onSelect={() => {
                      setOpen(false);
                      window.location.href = item.href;
                    }}
                    className="flex flex-col items-start gap-0.5 cursor-pointer"
                  >
                    <span className="font-semibold text-foreground">{item.title}</span>
                    <span className="text-xs text-muted-foreground">{item.desc}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
