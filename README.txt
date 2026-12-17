$MCM mockup. Static HTML/CSS/JS, no build step, no tracking, no wallet, no data.

Deploy to Vercel
  CLI:  cd ~/Desktop/mcm && npx vercel          (preview)
        npx vercel --prod                        (live)
  Web:  push this folder to a GitHub repo, then import it at vercel.com/new
        Framework preset: Other. Build command and output directory: leave empty.

After you have a domain
  In index.html change  content="/og.png"  to  content="https://YOUR-DOMAIN/og.png"
  so the link preview shows up on X and Telegram.

All casters, numbers and the "cast (pretend)" button are fake. Keep the MOCKUP strip while they are there.
