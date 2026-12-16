Step 1: Install GitHub CLI

bash
brew install gh
Step 2: Login

bash
gh auth login
Step 3: Run this from your project directory

bash
while IFS='=' read -r key value; do
  [[ -z "$key" || "$key" == \#* ]] && continue
  gh secret set "$key" --body "$value"
done < .env





this is to push the .env credentials to the github secrets and variable field without entering manually



Automate Vercel environment variables
Install Vercel CLI:


bash
npm install -g vercel
Login:


bash
vercel login
Link your project:


bash
vercel link
Then import your environment variables:


bash
vercel env pull
Note: vercel env pull downloads existing Vercel environment variables; it does not upload your local .env.

For uploading, you can use:


bash
while IFS='=' read -r key value; do
  [[ -z "$key" || "$key" == \#* ]] && continue
  printf '%s' "$value" | vercel env add "$key" production
done < .env


