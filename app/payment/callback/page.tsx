"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { paymentStatus } from "@/server-actions/payment";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  CreditCard,
  User,
  Calendar,
  DollarSign,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import jsPDF from "jspdf";

interface PaymentResponse {
  charge: {
    id: string;
    status: "CAPTURED" | "FAILED" | "PENDING" | "INITIATED" | "DECLINED";
    amount: number;
    currency: string;
    description: string;
    customer?: {
      first_name: string;
      email: string;
      phone?: {
        country_code: string;
        number: string;
      };
    };
    transaction?: {
      created: string;
      completed?: string;
    };
    response?: {
      code: string;
      message: string;
    };
    card?: {
      brand: string;
      last_four: string;
    };
    receipt?: {
      id: string;
      email: boolean;
      sms: boolean;
    };
  };
  order: {
    id: string;
    userId: string;
    courseId: string;
    amount: number;
    status: "PAID" | "PENDING" | "FAILED";
    tapChargeId: string;
    createdAt: string;
    updatedAt: string;
    course: {
      id: string;
      title: string;
      thumbnail: string;
    };
    user: {
      id: string;
      firstName: string;
      lastName: string;
      email: string;
    };
  };
}

function PaymentCallbackContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [paymentData, setPaymentData] = useState<PaymentResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const tapId = searchParams.get("tap_id");

  useEffect(() => {
    if (tapId) {
      checkPaymentStatus();
    } else {
      setError("No payment ID provided");
      setLoading(false);
    }
  }, [tapId]);

  const checkPaymentStatus = async () => {
    try {
      setLoading(true);
      const response = await paymentStatus(tapId!);
      setPaymentData(response);
    } catch (err: any) {
      setError(err.message || "Failed to check payment status");
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "CAPTURED":
      case "PAID":
        return <CheckCircle className="h-8 w-8 text-green-500" />;
      case "FAILED":
      case "DECLINED":
        return <XCircle className="h-8 w-8 text-red-500" />;
      case "PENDING":
      case "INITIATED":
        return <Clock className="h-8 w-8 text-yellow-500" />;
      default:
        return <AlertCircle className="h-8 w-8 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "CAPTURED":
      case "PAID":
        return "bg-green-100 text-green-800 border-green-200";
      case "FAILED":
      case "DECLINED":
        return "bg-red-100 text-red-800 border-red-200";
      case "PENDING":
      case "INITIATED":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const formatAmount = (amount: number, currency: string) => {
    // Convert from cents to main currency unit if needed
    const displayAmount = amount;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
    }).format(displayAmount);
  };

  const generatePDF = () => {
    if (!paymentData) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let yPosition = margin;

    // Helper function to add text with line breaks
    const addText = (text: string, x: number, y: number, options: any = {}) => {
      const lines = doc.splitTextToSize(text, pageWidth - 2 * margin);
      doc.text(lines, x, y, options);
      return y + lines.length * 5 + 5;
    };

    // Header
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    yPosition = addText("Payment Receipt", margin, yPosition, {
      align: "center",
    });

    yPosition += 10;

    // Company/Platform Info
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    yPosition = addText("Hosny Learning Platform", margin, yPosition, {
      align: "center",
    });
    yPosition = addText("Educational Excellence", margin, yPosition, {
      align: "center",
    });

    yPosition += 15;

    // Receipt Details
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    yPosition = addText("Receipt Details", margin, yPosition);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    yPosition = addText(
      `Receipt ID: ${paymentData.charge.id}`,
      margin,
      yPosition
    );
    yPosition = addText(`Order ID: ${paymentData.order.id}`, margin, yPosition);
    yPosition = addText(
      `Date: ${formatDate(paymentData.order.createdAt)}`,
      margin,
      yPosition
    );
    yPosition = addText(
      `Status: ${paymentData.charge.status}`,
      margin,
      yPosition
    );

    yPosition += 10;

    // Course Information
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    yPosition = addText("Course Information", margin, yPosition);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    yPosition = addText(
      `Course: ${paymentData.order.course.title}`,
      margin,
      yPosition
    );
    yPosition = addText(
      `Course ID: ${paymentData.order.courseId}`,
      margin,
      yPosition
    );

    yPosition += 10;

    // Payment Information
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    yPosition = addText("Payment Information", margin, yPosition);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    yPosition = addText(
      `Amount: ${formatAmount(
        paymentData.charge.amount,
        paymentData.charge.currency
      )}`,
      margin,
      yPosition
    );
    yPosition = addText(
      `Description: ${paymentData.charge.description}`,
      margin,
      yPosition
    );

    if (paymentData.charge.card) {
      yPosition = addText(
        `Payment Method: ${paymentData.charge.card.brand} •••• ${paymentData.charge.card.last_four}`,
        margin,
        yPosition
      );
    }

    yPosition += 10;

    // Customer Information
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    yPosition = addText("Customer Information", margin, yPosition);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    yPosition = addText(
      `Name: ${paymentData.order.user.firstName} ${paymentData.order.user.lastName}`,
      margin,
      yPosition
    );
    yPosition = addText(
      `Email: ${paymentData.order.user.email}`,
      margin,
      yPosition
    );
    yPosition = addText(
      `User ID: ${paymentData.order.user.id}`,
      margin,
      yPosition
    );

    if (paymentData.charge.customer?.phone) {
      yPosition = addText(
        `Phone: ${paymentData.charge.customer.phone.number}`,
        margin,
        yPosition
      );
    }

    yPosition += 15;

    // Footer
    doc.setFontSize(8);
    doc.setFont("helvetica", "italic");
    yPosition = addText("Thank you for your purchase!", margin, yPosition, {
      align: "center",
    });
    yPosition = addText(
      "This receipt serves as proof of payment for your course enrollment.",
      margin,
      yPosition,
      { align: "center" }
    );

    // Add a line separator
    doc.setLineWidth(0.5);
    doc.line(margin, yPosition + 5, pageWidth - margin, yPosition + 5);

    yPosition += 10;
    doc.setFontSize(8);
    yPosition = addText(
      `Generated on: ${new Date().toLocaleString()}`,
      margin,
      yPosition,
      { align: "center" }
    );

    // Save the PDF
    const fileName = `receipt-${paymentData.order.course.title
      .replace(/\s+/g, "-")
      .toLowerCase()}-${paymentData.charge.id}.pdf`;
    doc.save(fileName);
  };
  console.log(paymentData);
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="flex flex-col items-center justify-center p-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Checking payment status...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="flex flex-col items-center justify-center p-8">
            <XCircle className="h-12 w-12 text-red-500 mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Payment Error
            </h2>
            <p className="text-gray-600 text-center mb-6">{error}</p>
            <Button onClick={() => router.push("/")} variant="outline">
              Return to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!paymentData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="flex flex-col items-center justify-center p-8">
            <AlertCircle className="h-12 w-12 text-gray-500 mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              No Payment Data
            </h2>
            <p className="text-gray-600 text-center mb-6">
              Unable to retrieve payment information.
            </p>
            <Button onClick={() => router.push("/")} variant="outline">
              Return to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          {paymentData.charge.status === "CAPTURED" &&
          paymentData.order.status === "PAID" ? (
            <div className="relative">
              {/* Success Animation Background */}

              <div className="relative z-10 flex justify-center mb-6">
                <div className="relative">
                  <CheckCircle className="h-16 w-16 text-green-500 animate-checkmark" />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-green-600 mb-3 animate-fade-in">
                Payment Successful!
              </h1>
              <p className="text-lg text-green-700 mb-4 animate-fade-in">
                Your payment has been processed successfully
              </p>
              <Badge className="bg-green-500 text-white text-sm font-medium px-4 py-2 animate-fade-in shadow-lg">
                ✓ CAPTURED
              </Badge>
            </div>
          ) : (
            <div>
              <div className="flex justify-center mb-4">
                {getStatusIcon(paymentData.charge.status)}
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Payment{" "}
                {paymentData.charge.status === "FAILED" ||
                paymentData.charge.status === "DECLINED"
                  ? "Failed"
                  : "Processing"}
              </h1>
              <Badge
                className={`${getStatusColor(
                  paymentData.charge.status
                )} text-sm font-medium`}
              >
                {paymentData.charge.status}
              </Badge>
            </div>
          )}
        </div>

        {/* Course Information Card */}
        <Card className="mb-6 border-blue-200 bg-blue-50/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Course Purchase
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Image
                height={64}
                width={64}
                src={paymentData.order.course.thumbnail || "/placeholder.jpg"}
                alt={paymentData.order.course.title}
                className="w-16 h-16 rounded-lg object-cover"
                onError={(e) => {
                  e.currentTarget.src = "/placeholder.jpg";
                }}
              />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">
                  {paymentData.order.course.title}
                </h3>
                <p className="text-sm text-gray-600">
                  Course ID: {paymentData.order.courseId}
                </p>
              </div>
            </div>
            <Separator />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Order ID
                </label>
                <p className="text-sm text-gray-900">{paymentData.order.id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Order Status
                </label>
                <Badge className={getStatusColor(paymentData.order.status)}>
                  {paymentData.order.status}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Payment Card */}
        <Card
          className={`mb-6 ${
            paymentData.charge.status === "CAPTURED"
              ? "border-green-200 bg-green-50/30"
              : ""
          }`}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Payment Details
              {paymentData.charge.status === "CAPTURED" && (
                <span className="ml-2 text-green-600 text-sm font-normal">
                  ✓ Completed
                </span>
              )}
            </CardTitle>
            <CardDescription>
              Transaction ID: {paymentData.charge.id}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Amount
                </label>
                <p className="text-lg font-semibold text-gray-900">
                  {formatAmount(
                    paymentData.charge.amount,
                    paymentData.charge.currency
                  )}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Description
                </label>
                <p className="text-sm text-gray-900">
                  {paymentData.charge.description}
                </p>
              </div>
            </div>

            <Separator />

            {paymentData.charge.card && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">
                      Card
                    </label>
                    <p className="text-sm text-gray-900">
                      {paymentData.charge.card.brand} ••••{" "}
                      {paymentData.charge.card.last_four}
                    </p>
                  </div>
                  {paymentData.charge.receipt && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Receipt ID
                      </label>
                      <p className="text-sm text-gray-900">
                        {paymentData.charge.receipt.id}
                      </p>
                    </div>
                  )}
                </div>
                <Separator />
              </>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Created
                </label>
                <p className="text-sm text-gray-900">
                  {formatDate(paymentData.order.createdAt)}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Updated
                </label>
                <p className="text-sm text-gray-900">
                  {formatDate(paymentData.order.updatedAt)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customer Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Customer Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-500">Name</label>
              <p className="text-sm text-gray-900">
                {paymentData.order.user.firstName}{" "}
                {paymentData.order.user.lastName}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Email</label>
              <p className="text-sm text-gray-900">
                {paymentData.order.user.email}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">
                User ID
              </label>
              <p className="text-sm text-gray-900">
                {paymentData.order.user.id}
              </p>
            </div>
            {paymentData.charge.customer?.phone && (
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Phone
                </label>
                <p className="text-sm text-gray-900">
                  {paymentData.charge.customer.phone.number}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Response Details (for failed payments) */}
        {(paymentData.charge.status === "FAILED" ||
          paymentData.charge.status === "DECLINED") &&
          paymentData.charge.response && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-600">
                  <AlertCircle className="h-5 w-5" />
                  Error Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-sm text-red-800">
                    <strong>Error Code:</strong>{" "}
                    {paymentData.charge.response.code}
                  </p>
                  <p className="text-sm text-red-800 mt-1">
                    <strong>Message:</strong>{" "}
                    {paymentData.charge.response.message}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

        {/* Success Message for CAPTURED */}
        {paymentData.charge.status === "CAPTURED" &&
          paymentData.order.status === "PAID" && (
            <Card className="mb-6 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-semibold text-green-800">
                      Welcome to {paymentData.order.course.title}!
                    </h3>
                    <p className="text-sm text-green-600">
                      You now have full access to all course materials
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {paymentData.charge.status === "CAPTURED" &&
          paymentData.order.status === "PAID" ? (
            <>
              <Button
                onClick={() =>
                  router.push(`/student/course/${paymentData.order.courseId}`)
                }
                className="flex-1 sm:flex-none bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
              >
                🎓 Start Learning
              </Button>
              <Button
                onClick={() => router.push("/student/dashboard")}
                variant="outline"
                className="flex-1 sm:flex-none border-green-300 text-green-700 hover:bg-green-50 font-semibold py-3 px-6 rounded-lg transition-all duration-200"
              >
                📚 Go to Dashboard
              </Button>
              <Button
                onClick={generatePDF}
                variant="outline"
                className="flex-1 sm:flex-none border-green-300 text-green-700 hover:bg-green-50 font-semibold py-3 px-6 rounded-lg transition-all duration-200"
              >
                📄 Download PDF
              </Button>
            </>
          ) : paymentData.charge.status === "FAILED" ||
            paymentData.charge.status === "DECLINED" ? (
            <>
              <Button
                onClick={() =>
                  router.push(`/course/${paymentData.order.courseId}`)
                }
                className="flex-1 sm:flex-none"
              >
                Try Again
              </Button>
              <Button
                onClick={() => router.push("/all-courses")}
                variant="outline"
                className="flex-1 sm:flex-none"
              >
                Browse Courses
              </Button>
            </>
          ) : (
            <Button
              onClick={() => checkPaymentStatus()}
              variant="outline"
              className="flex-1 sm:flex-none"
            >
              Refresh Status
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PaymentCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardContent className="flex flex-col items-center justify-center p-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
              <p className="text-gray-600">Loading payment status...</p>
            </CardContent>
          </Card>
        </div>
      }
    >
      <PaymentCallbackContent />
    </Suspense>
  );
}
