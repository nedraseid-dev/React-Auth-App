// ADD these fields to your User schema
const userSchema = new mongoose.Schema({
  // ... your existing fields
  googleId: String,
  githubId: String,
  // ... rest of schema
});