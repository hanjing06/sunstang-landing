import ButtonLink from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <main id="main-content" className="bg-ink px-4 py-24 text-paper sm:px-6">
      <div className="mx-auto max-w-[90rem]">
        <h1 className="display text-[17vw] leading-[0.8] text-sun 2xl:text-[16rem]">Off course.</h1>
        <p className="mt-8 max-w-md text-lg text-muted-dark">That page may have moved, or the address is wrong.</p>
        <div className="mt-8">
          <ButtonLink href="/">Back home</ButtonLink>
        </div>
      </div>
    </main>
  );
}
