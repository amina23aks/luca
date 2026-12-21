if (process.env.VERCEL_ENV !== "preview") {
  console.error("This review branch is restricted to Vercel Preview. Production deployment is blocked.");
  process.exit(1);
}
console.log("Confirmed Vercel Preview environment.");
