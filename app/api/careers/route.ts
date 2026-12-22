import { NextResponse } from "next/server";
import { isCareerDepartment, isInHandSalary, isNoticeDays, isPincode } from "@/lib/careers";
import { careersCollection } from "@/lib/mongodb";
import { findPlace } from "@/lib/pincode";
import { uploadCareerResume } from "@/lib/s3";

const MAX_BYTES = 5 * 1024 * 1024;

function text(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function safeFileName(name: string) {
  const base = name.replace(/\.pdf$/i, "").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "");
  return `${base || "resume"}.pdf`;
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const fullName = text(form.get("fullName"));
    const email = text(form.get("email")).toLowerCase();
    const phone = text(form.get("phone"));
    const department = text(form.get("department"));
    const noticePeriod = text(form.get("noticePeriod"));
    const inHandSalary = text(form.get("inHandSalary"));
    const pincode = text(form.get("pincode"));
    const resume = form.get("resume");

    if (!fullName || !email || !phone) {
      return NextResponse.json({ error: "Name, email, and phone are required." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    }
    if (!isCareerDepartment(department)) {
      return NextResponse.json({ error: "Select the department you are applying for." }, { status: 400 });
    }
    if (!isNoticeDays(noticePeriod)) {
      return NextResponse.json({ error: "Enter your notice period in days, up to 99." }, { status: 400 });
    }
    if (!isInHandSalary(inHandSalary)) {
      return NextResponse.json({ error: "Enter your current in-hand salary." }, { status: 400 });
    }
    if (!isPincode(pincode)) {
      return NextResponse.json({ error: "Enter the 6-digit pincode where you currently live." }, { status: 400 });
    }
    const place = findPlace(pincode);
    if (!place) {
      return NextResponse.json({ error: "We could not find this pincode. Check it or use a nearby one." }, { status: 400 });
    }
    if (!(resume instanceof File)) {
      return NextResponse.json({ error: "Attach your resume as a PDF." }, { status: 400 });
    }
    if (resume.size <= 0 || resume.size > MAX_BYTES) {
      return NextResponse.json({ error: "The resume must be a PDF no larger than 5 MB." }, { status: 400 });
    }

    const fileName = resume.name || "resume.pdf";
    const looksPdf = fileName.toLowerCase().endsWith(".pdf") || resume.type === "application/pdf";
    if (!looksPdf) {
      return NextResponse.json({ error: "Only PDF resumes are accepted." }, { status: 400 });
    }

    const buffer = Buffer.from(await resume.arrayBuffer());
    if (buffer.subarray(0, 4).toString("utf8") !== "%PDF") {
      return NextResponse.json({ error: "Only PDF resumes are accepted." }, { status: 400 });
    }

    const storedName = safeFileName(fileName);
    const key = `vytalix/careers/${Date.now()}-${storedName}`;
    const collection = await careersCollection();
    await collection.estimatedDocumentCount();
    const uploaded = await uploadCareerResume(key, buffer);
    const createdAt = new Date();
    const result = await collection.insertOne({
      fullName,
      email,
      phone,
      department,
      role: department,
      noticePeriod,
      inHandSalary,
      pincode,
      city: place.city,
      state: place.state,
      resumeFileName: fileName,
      resumeKey: uploaded.key,
      resumeUrl: uploaded.url,
      resumeBucket: uploaded.bucket,
      resumeSize: buffer.length,
      contentType: "application/pdf",
      createdAt,
    });

    return NextResponse.json({
      ok: true,
      id: result.insertedId.toString(),
      message: "Resume uploaded. We have received your application.",
    });
  } catch (error) {
    console.error("Career application failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json(
      { error: "The resume could not be uploaded. Please try again." },
      { status: 500 },
    );
  }
}
