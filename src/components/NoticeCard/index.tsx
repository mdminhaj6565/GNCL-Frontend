"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface Props {
  title: string;
  date: string;
  subject: string;
  body: string;
}

const NoticeCard = ({ title, date, subject, body }: Props) => {
  return (
    <Card className="p-6 bg-white">
      <CardHeader className="p-0">
        <CardTitle className="text-xl text-center font-bold font-display">Notice</CardTitle>
      </CardHeader>

      <CardContent className="p-0 text-lg leading-relaxed space-y-3">
        <h6 className="font-semibold">{title}</h6>
        <p className="text-muted-foreground">Date: {date}</p>

        <p className="font-medium ">{subject}</p>

        <p className="text-muted-foreground whitespace-pre-line">{body}</p>
      </CardContent>
    </Card>
  );
};

export default NoticeCard;
