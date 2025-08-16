//- app/page.tsx

import WaitlistForm from "@/components/waitlist-form";

const ComingSoonPage = () => {
  return (
    <>
      <main className="pt-65 bg-background flex flex-col items-center justify-center text-center p-4 bg-[url(/images/siluet-crop.jpg)] bg-position-[center_top_4rem] bg-no-repeat">
        <h1 className="text-5xl font-extrabold text-primary mb-4">Sesuatu yang besar akan datang</h1>
        <p className="text-lg text-secondary max-w-xl mb-8">
          Jadilah yang pertama tahu saat produk kami meluncur. Daftarkan email Anda di daftar tunggu kami dan dapatkan akses awal.
        </p>

        <WaitlistForm />

        <footer className="fixed bottom-5 z-0 text-center text-sm text-secondary">
          © 2025 DNA. Semua hak cipta dilindungi undang-undang.
        </footer>
      </main>
    </>
  );
}

export default ComingSoonPage;
