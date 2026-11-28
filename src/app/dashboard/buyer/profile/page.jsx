import React from "react";
import { Card, Avatar, Button, Chip } from "@heroui/react";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiCalendar,
  FiEdit3,
  FiShield,
} from "react-icons/fi";
import { redirect } from "next/navigation";
import { getBuyerProfile } from "@/lib/api/user";

export const metadata = {
  title: "My Profile | bKroy",
};

export default async function BuyerProfilePage() {
  const profile = await getBuyerProfile();

//   console.log("profile", profile)

  if (!profile) {
    redirect("/auth/login");
  }

  // Safely format the date depending on how MongoDB serialized it
  const joinDate = new Date(
    profile.createdAt?.$date || profile.createdAt,
  ).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* 1. Profile Banner & Header Card */}
      <Card className="border border-white/10 bg-zinc-950 overflow-visible mt-12">
        {/* Banner Background */}
        <div className="h-32 w-full bg-linear-to-r from-[#0A7C6E]/40 to-[#09090b] rounded-t-2xl relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        </div>

        <Card.Content className="relative px-6 pb-6 pt-0 sm:px-10 sm:pb-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            {/* Avatar & Name */}
            <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-end -mt-12 relative z-10">
              <Avatar
                src={profile.image || undefined}
                name={profile.name}
                className="w-28 h-28 text-large border-4 border-zinc-950 bg-zinc-800 text-white shadow-xl"
                fallback={
                  <span className="text-3xl font-bold">
                    {profile.name?.charAt(0).toUpperCase()}
                  </span>
                }
              />
              <div className="text-center sm:text-left mb-1">
                <h1 className="text-2xl font-bold text-white tracking-tight">
                  {profile.name}
                </h1>
                <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
                  <Chip
                    size="sm"
                    className="bg-[#0A7C6E]/20 text-[#0A7C6E] border-none capitalize font-medium"
                  >
                    {profile.role} Account
                  </Chip>
                  <span className="text-sm text-zinc-500 flex items-center gap-1">
                    <FiCalendar /> Joined {joinDate}
                  </span>
                </div>
              </div>
            </div>

            {/* Edit Button */}
            <Button
              className="bg-white/5 border border-white/10 text-white hover:bg-white/10 w-full sm:w-auto"
              startContent={<FiEdit3 />}
            >
              Edit Profile
            </Button>
          </div>
        </Card.Content>
      </Card>

      {/* 2. Personal Information Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Contact Info Card */}
        <Card className="border border-white/10 bg-zinc-950">
          <Card.Header className="px-6 pt-6 pb-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FiShield className="text-[#0A7C6E]" /> Contact Information
            </h2>
          </Card.Header>
          <Card.Content className="p-6 space-y-6">
            {/* Email Field */}
            <div>
              <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2 flex">
                Email Address
              </label>
              <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                <div className="flex items-center gap-3 text-zinc-300">
                  <FiMail className="text-zinc-500" />
                  <span>{profile.email}</span>
                </div>
                {profile.emailVerified ? (
                  <Chip
                    size="sm"
                    color="success"
                    variant="flat"
                    className="bg-green-500/10 text-green-500"
                  >
                    Verified
                  </Chip>
                ) : (
                  <Chip
                    size="sm"
                    color="warning"
                    variant="flat"
                    className="bg-yellow-500/10 text-yellow-500"
                  >
                    Unverified
                  </Chip>
                )}
              </div>
            </div>

            {/* Phone Field (Optional) */}
            <div>
              <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2 flex">
                Phone Number
              </label>
              <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-zinc-300">
                <FiPhone className="text-zinc-500" />
                <span>
                  {profile.phone || (
                    <span className="text-zinc-600 italic">Not provided</span>
                  )}
                </span>
              </div>
            </div>
          </Card.Content>
        </Card>

        {/* Location & Settings Card */}
        <Card className="border border-white/10 bg-zinc-950">
          <Card.Header className="px-6 pt-6 pb-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FiMapPin className="text-[#0A7C6E]" /> Address Details
            </h2>
          </Card.Header>
          <Card.Content className="p-6 space-y-6">
            {/* Location Field (Optional) */}
            <div>
              <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2 flex">
                Primary Location
              </label>
              <div className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-zinc-300 min-h-[104px]">
                <FiMapPin className="text-zinc-500 mt-1 flex-shrink-0" />
                <span className="leading-relaxed">
                  {profile.location || (
                    <span className="text-zinc-600 italic">
                      No location added yet. Update your profile to add a
                      shipping address.
                    </span>
                  )}
                </span>
              </div>
            </div>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}
