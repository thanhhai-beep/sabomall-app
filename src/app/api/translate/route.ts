import { translate } from "bing-translate-api"
import { map } from "lodash"

const onTranslate = async (text: string) => {
  return await translate(text, null, "vi")
    .then((res) => {
      return res?.translation
    })
    .catch((err) => {
      console.error(err)
    })
}

export async function POST(req: Request) {
  try {
    const data = await req.json()
    const data2 = await Promise.all(map(data, (item: any) => onTranslate(item.supplier)))
    const data3 = map(data, (item: any, index: number) => ({
      ...item,
      translated: data2[index],
    }))
    return Response.json(data3)
  } catch (e) {
    return new Response(String(e), {
      status: 500,
    })
  }
}
