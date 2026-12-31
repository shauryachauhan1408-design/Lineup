# Readme
## Description
Linup is a web app for small and medium businesses to manage people queues for every service they offer e.g. Barbar shops (hair styling, beard, etc). Onboard your business and  create digital e-queues, that your customers can join and track their positions in real-time.

## For reviewers
You can explore the entire platform without using any credentials.

You’ll need to authenticate once you decide to onboard a business and manage it.

The sign in page works as both signin and signup. You do not need a password for signup (or signin). Just an OTP sent to the email you provide.

There are 2 businesses already registered for you to test. You just need to click the explore button on the landing page. (Please note exploring is completely public, no need to sign in or sign up.

## Overview and Features
#### Businesses can
Manage all digital e-queues e.g. create, edit, delete for services they offer

Manage customers (guests) joined in an e-queue e.g. remove guests from queue once they are serviced.

Share their e-queue page either through a QR code (can be pasted on their shops) OR copy the unique url for their e-queue

Watch realtime customers who are waiting in the queue for their next turn.

#### Customers can
Explore entire platform without needing to sign in or sign up

Watch their position in the e-queue in realtime

Share that e-queue unique url to their friends and family if they want to recommend

Join any e-queue from any business from the entire platform

Every URL in the app i.e. businesses, e-queues , is search engine friendly so that your business can rank easily  and independently

## Local Project Setup
Ensure your machine has node v26, pnpm v12 and git

Clone the repo to your local filesystem

Change the current working directory to cloned repo path

Collect env secrets

Looking simultaneously into .env.example file in recommended

Create a copy of .env.example as .env.local

Create a postgres instance on neon and copy the creds to .env.local

Create a neon auth instance and copy the creds in .env.local. Please generate a random 32 byte secret for NEON_AUTH_COOKIE_SECRET

Command: openssl rand -base64 32

Create a public neon object storage bucket and store the AWS compatible secrets to env.local

Create a 32 byte rand secret (same as before) for FILES_API_SECRET

Create a neon realtime instance and copy the creds to .env.local

Further instructions on other secrets are already present in .env.example file itself.

Run pnpm i to install project deps

Run pnpm db:push to push the tables to neon postgres

Run pnpm build to build the project on your machine

Run pnpm start to start the project 

## Tech Stack
Nextjs 16

React 19

Typescript

Tailwindcss 4

Shadcn Components

Neon Postgres

Neon Better Auth

Neon Object Storage

Neon Realtime

## Credits
Shadcn - https://ui.shadcn.com

Logoipsum - https://logoipsum.com/

ReUI - https://reui.io

Shadn Blocks - https://www.shadcnblocks.com


## AI Help
Found @t3-oss/env-nextjs, reui upload component (https://reui.io/docs/components/base/file-upload), url-slug, use-debounce

Fix error by calling neon auth client .signIn.emailOtp() instead of wrong auth client emailOtp.checkVerificationOtp 

Pass boolean values through html form using integers 0 and 1 and parse them as false and true on server

Learn about shadcn combobox component and its different customisations, attributes, etc.

Learn about debounce and useDebouncedCallback hook that waits for some time before calling the function.

Help me quickly find non support of drizzle plugin i.e. better in neon realtime seal query, so i could switch quickly to raw drizzle client just 
for neon realtime

Fix better drizzle plugin error during production nextjs build.

Found solution to neon storage image not being rendered due to some private ip resolution, fix was to set dangerouslyAllowLocalIP as true in nextjs config

## UI Screenshots
#### Landing
<img width="1826" height="963" alt="1" src="https://github.com/user-attachments/assets/3a88a33f-b55e-48fe-bf86-43b89381cb54" />

#### Browse Businesses
<img width="1826" height="963" alt="2" src="https://github.com/user-attachments/assets/03404bf2-cb13-445a-bbac-297a65149fb3" />

#### Business e-queues Page
<img width="1826" height="963" alt="3" src="https://github.com/user-attachments/assets/5036e578-c558-4bf5-9ff0-a6208a08f26a" />

#### E-queue page
<img width="1826" height="963" alt="4" src="https://github.com/user-attachments/assets/7b94c525-7d92-4daa-96b7-6be55ace2931" />

#### Share E-queue
<img width="1826" height="963" alt="5" src="https://github.com/user-attachments/assets/5efc40d6-919e-4618-8c8e-064ad49e0bd0" />

#### Join E-queue
<img width="1826" height="963" alt="6" src="https://github.com/user-attachments/assets/d0298c77-12c5-44e0-82d7-2a8207f7288e" />

#### Live Guest
<img width="1826" height="963" alt="7" src="https://github.com/user-attachments/assets/f4cbc6fb-3fde-440d-b7c5-ff0beedfb6f0" />

#### Business e-queues page (Dark Mode)
<img width="1826" height="963" alt="8" src="https://github.com/user-attachments/assets/2701e189-1395-41ae-8255-9d3011c9f703" />

#### E-queue Page
<img width="1826" height="963" alt="9" src="https://github.com/user-attachments/assets/734a73f5-f3b0-4480-9f05-2c886bcdefa9" />

#### Create e-queue
<img width="1826" height="963" alt="10" src="https://github.com/user-attachments/assets/c33794d9-a9d2-4ea7-9c2c-f39499dd1f3c" />

#### Edit e-queue Page
<img width="1826" height="963" alt="11" src="https://github.com/user-attachments/assets/2caeba24-64d2-41ee-94c9-4f68b7d70571" />

#### Signin/Signup Page
<img width="1826" height="963" alt="12" src="https://github.com/user-attachments/assets/ff21ee47-f6d0-4293-8fac-95447b5e0f3b" />

