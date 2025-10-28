import Head from "next/head";
import Link from "next/link";
import { Button } from "~/components/ui/button";

import { api } from "~/utils/api";
import { useCallback, useRef, useState } from "react";
import { Input } from "~/components/ui/input";
import { PageContainer } from "~/components/layout/PageContainer";
import { SectionContainer } from "~/components/layout/SectionContainer";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <>
      <PageContainer>
        <SectionContainer>
          <main className="flex min-h-screen flex-col items-center justify-center bg-background gap-y-8">
            <h1 className="text-3xl text-primary">Hello {count}</h1>
            <p className="text-muted-foreground">masukan nama kamu <Input type="text" placeholder="Nama" name="nama" /></p>
            <Button onClick={() => setCount(count + 1)} className="hover:cursor-pointer">Ayo sentuh</Button>
          </main>
        </SectionContainer>
      </PageContainer>
    </>
  );
}
