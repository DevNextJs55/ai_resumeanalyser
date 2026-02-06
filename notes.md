npm create vite@latest
npm install clsx tailwind-merge pdfjs-dist zustand
npm install -D tw-animate-css

copy assets and app.css from jsm

app/routes/home.tsx
---------------------
1. set Title, description
2. remove welcome componenet
3. create Navbar and place in home
4. create constant/index.tsx copy from jsm
5. create types/index.d.ts copy from jsm

Create comp ResumeCard

puter.js -implement
---------------------
Add the putter script in the root.tsx
<script src="https://js.puter.com/v2/"></script>

add the file app/lib/puter.ts-- copy content from jsm
add the file app/types/puter.d.ts --from jsm
--this means the above 2 file will provide all the puter APIs.

1. Create routes for auth --routes/auth.tsx in routes.ts file
2. create auth.tsx file --- and define login, logout, signin with puter functions
3. call puter init func in file root.tsx (puter init -checks cases ... isloading, ...)
4.  Now login and logout to puter works.
5. push to git.

