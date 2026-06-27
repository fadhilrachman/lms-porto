import React from "react";
import { Button } from "@nextui-org/button";
import { MessageCircle } from "lucide-react";

import Title from "./title";

const Community = () => {
  return (
    <section
      className="flex flex-col items-center text-center gap-6 px-6 md:px-16 py-16"
      id="community"
    >
      <Title
        subTitle="Join Our Community"
        subTitle2="Connect with thousands of learners, share your projects, get feedback, and grow together."
        title="Community"
      />
      <Button
        color="primary"
        size="lg"
        startContent={<MessageCircle className="w-4 h-4" />}
        onPress={() => window.open("https://discord.gg/example", "_blank")}
      >
        Join Discord
      </Button>
    </section>
  );
};

export default Community;
