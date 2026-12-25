import { createFiles, FilesError } from "files-sdk";
import { createFilesRouter } from "files-sdk/api";
import { neon } from "files-sdk/neon";
import { createRouteHandler } from "files-sdk/next";
import { env } from "@/env";
import { getAuthServer } from "@/lib/auth/server";

const router = createFilesRouter({
  files: createFiles({ adapter: neon({ bucket: env.S3_BUCKET }) }),
  maxUploadSize: 2 * 1024 * 1024,
  authorize: async () => {
    const { data: session } = await getAuthServer().getSession();
    if (!session?.user) {
      throw new FilesError("Unauthorized", "sign in");
    }
    return { keyPrefix: `users/${session.user.id}/posters/` };
  },
});

export const { POST, PUT } = createRouteHandler(router);
