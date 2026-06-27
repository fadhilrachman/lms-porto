"use client";

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardBody, CardFooter } from "@nextui-org/card";
import { Chip } from "@nextui-org/chip";
import { User, BookOpen } from "lucide-react";
import { useGetCourse } from "@/hooks/course.hook";
import { formatRupiah } from "@/lib/helper";
import SckeletonLoading from "./sckeleton-loading";
import { useRouter } from "next/navigation";
import BaseImg from "../shared/base-image";
import BaseIcon from "../shared/base-icon";

const ListCourse = () => {
  const router = useRouter();
  const { data, isFetching } = useGetCourse({ page: 1, per_page: 4 });
  const [idCourse, setIdCourse] = useState<string[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("myCourse");
        setIdCourse(stored ? JSON.parse(stored) : []);
      } catch {
        setIdCourse([]);
      }
    }
  }, []);

  return (
    <section className="px-6 md:px-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {isFetching
          ? [1, 2, 3, 4].map((val) => <SckeletonLoading key={val} />)
          : data?.result.map((course) => {
              const isPurchased = idCourse?.includes(course.id);
              return (
                <Card
                  key={course.id}
                  isPressable
                  onPress={() => {
                    router.push(
                      isPurchased
                        ? `profile/courses/${course.id}`
                        : `/course/${course.id}`,
                    );
                  }}
                  className="group bg-surface border border-white/5 hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/10"
                >
                  <CardHeader className="p-0 overflow-hidden">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-white/5">
                      {course?.thumbnail_img && (
                        <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                          <BaseImg src={course.thumbnail_img} alt={course.title} />
                        </div>
                      )}
                      <div className="absolute top-2 left-2 flex gap-2">
                        {course.is_free && (
                          <Chip size="sm" color="success" variant="flat">
                            Free
                          </Chip>
                        )}
                      </div>
                      {isPurchased && (
                        <div className="absolute top-2 right-2">
                          <Chip
                            size="sm"
                            color="primary"
                            variant="flat"
                          >
                            Purchased
                          </Chip>
                        </div>
                      )}
                    </div>
                  </CardHeader>

                  <CardBody className="px-4 pt-3 pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-sm leading-snug line-clamp-2 flex-1">
                        {course.title}
                      </p>
                      {course?.category && (
                        <Chip
                          size="sm"
                          variant="flat"
                          className="shrink-0"
                          startContent={
                            <BaseIcon iconKey={course.category.icon} />
                          }
                        >
                          {course.category.name}
                        </Chip>
                      )}
                    </div>
                    <p className="mt-2 text-sm font-semibold text-indigo-400">
                      {course.is_free ? (
                        <span className="text-emerald-400">Free</span>
                      ) : (
                        formatRupiah(course.price)
                      )}
                    </p>
                  </CardBody>

                  <CardFooter className="px-4 pt-1 pb-3">
                    <div className="flex w-full items-center justify-between">
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span className="text-xs">
                          {course._count?.chapter ?? 0} chapters
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <User className="w-3.5 h-3.5" />
                        <span className="text-xs">
                          {course._count?.transaction ?? 0}
                        </span>
                      </div>
                    </div>
                  </CardFooter>
                </Card>
              );
            })}
      </div>
    </section>
  );
};

export default ListCourse;
