function clean(value: string | undefined) {
  return (value ?? "").trim().replace(/^['"]|['"]$/g, "");
}

export function mongoUri() {
  const uri = clean(process.env.MONGO_URI);
  if (!uri) throw new Error("MONGO_URI is not set");
  return uri;
}

export function awsConfig() {
  const region = clean(process.env.AWS_REGION) || "ap-south-1";
  const bucket = clean(process.env.AWS_BUCKET) || clean(process.env.S3_BUCKET);
  const accessKeyId = clean(process.env.AWS_ACCESS_KEY_ID) || clean(process.env.AWS_ACCESS_KEY);
  const secretAccessKey = clean(process.env.AWS_SECRET_ACCESS_KEY);
  if (!bucket || !accessKeyId || !secretAccessKey) {
    throw new Error("AWS S3 settings are incomplete");
  }
  return { region, bucket, accessKeyId, secretAccessKey };
}
