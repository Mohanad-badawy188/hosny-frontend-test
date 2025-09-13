"use server";

import { api } from "@/lib/api";

// Types
export interface SubscriptionDto {
  email: string;
}

export interface Subscription {
  id: string;
  email: string;
  createdAt: string;
}

export interface SubscriptionResponse {
  message: string;
  subscription: Subscription;
}

// Newsletter Subscription Action
export async function subscribeToNewsletter(data: SubscriptionDto) {
  try {
    const response = await api.post<SubscriptionResponse>(
      "/subscriptions",
      data
    );
    return {
      success: true,
      message: response.message,
      subscription: response.subscription,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Subscription failed",
    };
  }
}
