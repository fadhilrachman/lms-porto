import { Card, CardBody } from "@nextui-org/card";
import React from "react";
import Marquee from "react-fast-marquee";

import Title from "./title";
import { useGetCategory } from "@/hooks/category.hook";
import BaseIcon from "../shared/base-icon";
import { useRouter } from "next/navigation";

const Category = () => {
  const router = useRouter();
  const { data } = useGetCategory({
    page: 1,
    per_page: 1000,
  });

  const categories = data?.result ?? [];

  if (categories.length === 0) return null;

  const mid = Math.ceil(categories.length / 2);
  const row1 = categories.slice(0, mid);
  const row2 = categories.slice(mid);

  return (
    <section className="space-y-6">
      <Title
        className="text-center px-6"
        subTitle="Explore Categories"
        title="Browse by Topic"
      />
      <Marquee pauseOnHover gradient={false} speed={40} className="py-2">
        <div className="flex gap-3 mx-4">
          {row1.map((item) => (
            <Card
              key={item.id}
              isPressable
              onPress={() => router.push(`/course?category_id=${item.id}`)}
              className="border border-white/5 bg-surface hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-all duration-300 cursor-pointer"
            >
              <CardBody className="flex-row items-center gap-3 px-5 py-3">
                <span className="text-indigo-400 text-lg">
                  <BaseIcon iconKey={item.icon} />
                </span>
                <span className="text-sm font-medium whitespace-nowrap">
                  {item.name}
                </span>
              </CardBody>
            </Card>
          ))}
        </div>
      </Marquee>
      <Marquee
        pauseOnHover
        direction="right"
        gradient={false}
        speed={40}
        className="py-2"
      >
        <div className="flex gap-3 mx-4">
          {row2.map((item) => (
            <Card
              key={item.id}
              isPressable
              onPress={() => router.push(`/course?category_id=${item.id}`)}
              className="border border-white/5 bg-surface hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-all duration-300 cursor-pointer"
            >
              <CardBody className="flex-row items-center gap-3 px-5 py-3">
                <span className="text-indigo-400 text-lg">
                  <BaseIcon iconKey={item.icon} />
                </span>
                <span className="text-sm font-medium whitespace-nowrap">
                  {item.name}
                </span>
              </CardBody>
            </Card>
          ))}
        </div>
      </Marquee>
    </section>
  );
};

export default Category;
