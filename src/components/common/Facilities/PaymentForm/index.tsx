/* eslint-disable react/no-unescaped-entities */
"use client";
import { Separator } from "@/components/ui/separator";
import FacilitiesBooking from "../FacilitiesBooking";
import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { PAYMENT_DATA } from "@/constant/paymentGatewayData";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { PaymentFormType, PaymentSchema } from "@/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";

const PaymentForm = () => {
  const [selected, setSelected] = useState("cash");
  const [showDialog, setShowDialog] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<PaymentFormType>({
    resolver: zodResolver(PaymentSchema),
    defaultValues: {
      cardNumber: "",
      cardHolder: "",
      expiry: "",
      cvv: "",
      billingName: "",
      memberId: "",
      refMemberId: "",
      email: "",
      phone: "",
    },
  });

  const onSubmit = async (values: PaymentFormType) => {
    setSubmitError(null);
    try {
      // Here you could call your API, e.g.:
      // await api.bookPayment(values);
      console.log("values", values);
      // Simulate successful async submission
      await new Promise((res) => setTimeout(res, 500));

      // On success:
      setShowDialog(true);
      form.reset();
    } catch (err) {
      console.error(err);
      setSubmitError("Something went wrong. Please try again.");
    }
  };

  return (
    <section className="2xl:mt-25 xl:mt-20 mt-14 py-8">
      <div className="container">
        <div className="grid grid-cols-12 gap-3 xl:gap-8">
          <div className="md:col-span-8 col-span-12">
            <h2 className="capitalize xl:text-5xl lg:text-4xl text-3xl">
              Confirm And Pay
            </h2>
            <h4 className="font-bold text-2xl capitalize my-4">
              Your Booking Details
            </h4>
            <div className="space-y-2">
              <div className="flex flex-col">
                <span className="font-medium">Dates:</span>{" "}
                <span className="font-light">Nov 16-18</span>
              </div>
              <div className="flex flex-col">
                <span className="font-medium">Guests:</span>
                <span className="font-light">
                  Adults {2} Children {1}
                </span>
              </div>
            </div>
            <Separator className="my-4" />
            <h4 className="font-bold text-2xl capitalize my-4">
              Choose Payment gateway
            </h4>
            <RadioGroup
              value={selected}
              onValueChange={setSelected}
              className="flex flex-col space-y-4 mb-8"
            >
              {PAYMENT_DATA.map((opt) => (
                <Label
                  key={opt.value}
                  htmlFor={opt.value}
                  className="flex items-center justify-between gap-4 cursor-pointer border border-muted p-4"
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center">
                      <Image
                        className="xl:w-8 lg:w-6 w-4"
                        src={opt.img}
                        width={32}
                        height={32}
                        alt="icon"
                      />
                      <span className="font-medium ms-3">{opt.label}</span>
                    </div>
                    <div className="text-sm text-muted-foreground font-light xl:me-20 lg:me-16 md:me-8 md:block hidden">
                      {opt.description}
                    </div>
                  </div>
                  <RadioGroupItem
                    id={opt.value}
                    value={opt.value}
                    className="mt-1 border-muted"
                  />
                </Label>
              ))}
            </RadioGroup>
            <div className="container py-12 max-w-4xl">
              <h4 className="text-2xl font-semibold mb-8">Credit/Debit Card</h4>

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-10"
                >
                  {/* CARD SECTION */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Card Number */}
                    <FormField
                      control={form.control}
                      name="cardNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Card Number</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="8900 2671 4788 XX70"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Card Holder */}
                    <FormField
                      control={form.control}
                      name="cardHolder"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Card Holder Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Perry Wilson" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Expiry */}
                    <FormField
                      control={form.control}
                      name="expiry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Expiry Date</FormLabel>
                          <FormControl>
                            <Input placeholder="09/28" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* CVV */}
                    <FormField
                      control={form.control}
                      name="cvv"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>CVV</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="•••"
                              type="password"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* BILLING ADDRESS */}
                  <h3 className="text-2xl font-semibold mt-4">
                    Billing Address
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <FormField
                      control={form.control}
                      name="billingName"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Perry Wilson" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Member ID */}
                    <FormField
                      control={form.control}
                      name="memberId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Member ID</FormLabel>
                          <FormControl>
                            <Input placeholder="123456" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Ref Member ID */}
                    <FormField
                      control={form.control}
                      name="refMemberId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Reference Member ID</FormLabel>
                          <FormControl>
                            <Input placeholder="PM-104" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Email */}
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="perry.wilson@example.com"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Phone */}
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mobile Number</FormLabel>
                          <FormControl>
                            <Input placeholder="(219) 555-0114" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* CANCELLATION POLICY */}
                  <div>
                    <h3 className="text-2xl font-semibold mb-4">
                      Cancellation Policy
                    </h3>
                    <p className="text-muted-foreground mb-3 font-light">
                      It is a long established fact that a reader will be
                      distracted by the readable content of a page when looking
                      at its layout. The point of using is that it has a
                      more-or-less normal distribution of letters.{" "}
                      <span className="text-primary cursor-pointer font-semibold">
                        Learn more
                      </span>
                    </p>
                    <p className="text-muted-foreground font-light">
                      There are many variations of passages of Lorem Ipsum
                      available, but the majority have suffered alteration in
                      some form, by injected humour, or randomised words which
                      don't look even slightly believable.
                      <span className="text-primary cursor-pointer font-semibold">
                        {" "}
                        Learn more
                      </span>
                    </p>
                  </div>

                  {/* SUBMIT BUTTON */}
                  <Button type="submit" className="w-full h-12 text-lg">
                    Confirm & Pay
                  </Button>
                </form>
              </Form>
            </div>
          </div>
          <div className="md:col-span-4 col-span-12">
            <Card className="sticky top-25 p-6 space-y-4">
              <h2 className="xl:text-5xl lg:text-4xl text-3xl">Premium Suite</h2>
              <Image src='/img/facilities/accommodation/img-1.png' width={344} height={200} alt="product"/>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>
                    ${500} x {3} nights
                  </span>
                  <span>$1500</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Discount</span>
                  <span>-$50</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Occupancy taxes and fees</span>
                  <span>$150</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <strong>Grand Total</strong>
                  <strong>$1600</strong>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="[&>button]:hidden">
          <DialogHeader>
            <div
              className={`inline-flex items-center justify-center ${
                submitError ? "bg-red-600" : "bg-primary"
              } mx-auto p-2 rounded-full`}
            >
              {submitError ? (
                <Image
                  width={32}
                  height={32}
                  src="/img/icons/block.png"
                  alt="icon"
                />
              ) : (
                <Image
                  width={32}
                  height={32}
                  src="/img/icons/tick-circle.png"
                  alt="icon"
                />
              )}
            </div>
            <DialogTitle
              className={`text-3xl text-center my-4 ${
                submitError ? "text-red-600" : "text-black"
              }`}
            >
              {submitError
                ? "Booking Failed!"
                : "   Your Booking Has Confirmed"}
            </DialogTitle>
            <DialogDescription className="text-center max-w-2/3 mx-auto font-light">
              {submitError
                ? submitError
                : `Thanks for choosing us! 
              Your booking has been confirmed, we will send booking details via
              email.`}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <Button
              variant={submitError ? "destructive" : "default"}
              className="w-full h-12"
              onClick={() => setShowDialog(false)}
            >
              Back to Home
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default PaymentForm;
