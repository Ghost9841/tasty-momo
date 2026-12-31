import { v2 as cloudinary } from 'cloudinary'
import { getAdmin } from '@/lib/require-admin'

// The upload widget calls this before every upload. Without a valid signature
// Cloudinary refuses the file, and only an admin can get one.
export async function POST(request: Request) {
  if (!(await getAdmin())) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { paramsToSign } = await request.json()
  const signature = cloudinary.utils.api_sign_request(
    paramsToSign,
    process.env.CLOUDINARY_API_SECRET!
  )
  return Response.json({ signature })
}