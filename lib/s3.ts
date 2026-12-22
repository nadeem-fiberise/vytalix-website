import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { awsConfig } from "@/lib/server-env";

let client: S3Client | undefined;

function s3() {
  if (!client) {
    const config = awsConfig();
    client = new S3Client({
      region: config.region,
      credentials: {
        accessKeyId: config.accessKeyId,
        secretAccessKey: config.secretAccessKey,
      },
    });
  }
  return client;
}

export async function uploadCareerResume(key: string, body: Buffer) {
  const { bucket, region } = awsConfig();
  await s3().send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: body,
      ContentType: "application/pdf",
      ContentDisposition: "attachment",
    }),
  );
  return {
    bucket,
    key,
    url: `https://${bucket}.s3.${region}.amazonaws.com/${key}`,
  };
}
