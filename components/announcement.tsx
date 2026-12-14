import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";

const Announcement = () => (
  <Badge asChild variant="secondary">
    <Link href="/widgets/finance">
      New Widget Category: Finance <ArrowRightIcon />
    </Link>
  </Badge>
);

export default Announcement;
