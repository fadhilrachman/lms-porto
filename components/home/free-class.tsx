import { Card, CardBody } from "@nextui-org/card";
import Image from "next/image";
import React from "react";
import { Button } from "@nextui-org/button";
import { useRouter } from "next/navigation";
import { GraduationCap } from "lucide-react";
import kobuAgencyImage from "@/public/images/kobu-agency.jpg";

const FreeClass = () => {
  const router = useRouter();

  return (
    <section className="px-6 md:px-16">
      <Card className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-indigo-900/60 via-indigo-950/40 to-background">
        <CardBody className="p-0">
          <div className="absolute inset-0">
            <Image
              alt=""
              className="object-cover w-full h-full opacity-20"
              src={kobuAgencyImage}
              fill
              sizes="100vw"
              style={{ objectPosition: "center 30%" }}
            />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 px-8 py-10 md:px-14 md:py-14">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-2 text-emerald-400 text-sm font-medium">
                <GraduationCap className="w-4 h-4" />
                <span>No cost. No catch.</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Start Learning for Free
              </h3>
              <p className="text-slate-400 max-w-md text-sm md:text-base">
                Access our curated selection of free classes and start building
                real skills today — no credit card required.
              </p>
            </div>
            <Button
              color="primary"
              size="lg"
              onPress={() => router.push("/course?is_free=true")}
              className="shrink-0"
            >
              Browse Free Classes
            </Button>
          </div>
        </CardBody>
      </Card>
    </section>
  );
};

export default FreeClass;
