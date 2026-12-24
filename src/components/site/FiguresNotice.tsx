import { FileText } from "lucide-react";

/** Stands in for financial figures that do not exist or could not be loaded, so nobody reads a zero. */
export function FiguresNotice({ failed, period }: { failed: boolean; period?: string }) {
  if (failed) {
    return (
      <div role="alert" className="rounded-2xl border border-destructive/30 bg-destructive/10 p-6 text-sm text-destructive font-arabic">
        تعذّر تحميل البيانات الآن. حاول مرّة أخرى بعد قليل.
      </div>
    );
  }
  return (
    <div className="rounded-2xl border border-border bg-card/40 p-8 text-center font-arabic">
      <FileText className="w-8 h-8 text-gold mx-auto mb-3" aria-hidden="true" />
      <h2 className="text-xl font-bold text-primary mb-2">
        {period ? `لا توجد بيانات منشورة عن ${period}` : "لا توجد بيانات منشورة بعد"}
      </h2>
      <p className="text-sm text-muted-foreground leading-loose max-w-xl mx-auto">
        ستظهر المبالغ والمستندات هنا عندما تُسجَّل فعلًا. لا نعرض أصفارًا أو تقديرات مكانها.
      </p>
    </div>
  );
}
