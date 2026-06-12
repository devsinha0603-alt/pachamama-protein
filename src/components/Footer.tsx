export function Footer() {
  return (
    <footer className="rule mt-12">
      <div className="mx-auto max-w-5xl px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="text-[14px] text-[#1A1815] dark:text-[#F2EEE5]">
            Pachamama Protein — Market Position Analysis
          </div>
          <div className="text-[12px] text-[#6B6660] dark:text-[#9B9690] mt-1">
            10 brands analysed · Verified from official sources · June 2026
          </div>
        </div>
        <div className="text-[11px] num text-[#6B6660] dark:text-[#9B9690]">
          Built by Dev Sinha
        </div>
      </div>
    </footer>
  );
}
