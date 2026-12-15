'use client'
import { useEffect} from "react";
import { usePathname, useSearchParams} from "next/navigation";
import Link from "next/link";


export default function Tags ({tags, locale,}: {tags: string[], locale: string}) {

const pathname = usePathname();

const searchParams = useSearchParams();

const currentTag = searchParams.get('tag') || "tout";


const tagColor: Record<string, [string, string]> = {
  Expositions: ["text-green-400", "hover:text-green-400"],
  Performances: ["text-green-400", "hover:text-green-400"],
  Workshops: ["text-green-400", "hover:text-green-400"],
  Presse: ["text-green-400", "hover:text-green-400"],
  Publications: ["text-green-400", "hover:text-green-400"],

};

 useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant'});
  }, [pathname]);


  return (

    <div className="flex gap-2 text-[0.85em]
    ">
    <span className=" flex flex-col lg:flex-row gap-2">
      <Link href={`/${locale}`}  className={` ${currentTag === "tout" ? "text-red-600" : "hover:text-red-600"}`} scroll={true}> {locale === "fr" ? "TOUT VOIR" : "SEE ALL"}</Link>
      <Link href={`/${locale}/?tag=expositions`} className={currentTag === "expositions" ? tagColor["Expositions"][0] : tagColor["Expositions"][1]}>{locale === 'fr' ? "ÉXPOSITIONS" : "WORKS"}</Link>
      <Link href={`/${locale}/?tag=performances`} className={currentTag === "performances" ? tagColor["Performances"][0] : tagColor["Performances"][1]}>PERFORMANCES</Link>
    </span>
    <span className=" flex flex-col lg:flex-row gap-2">
      <Link href={`/${locale}/?tag=workshops`} className={currentTag === "workshops" ? tagColor["Workshops"][0] : tagColor["Workshops"][1]}>WORKSHOPS</Link>
      <Link href={`/${locale}/?tag=presse`} className={currentTag === "presse" ? tagColor["Presse"][0] : tagColor["Presse"][1]}>{locale === 'fr' ? "PRESSE" : "PRESS"}</Link>
      <Link href={`/${locale}/?tag=publications`} className={currentTag === "publications" ? tagColor["Publications"][0] : tagColor["Publications"][1]}>PUBLICATIONS</Link>
    </span>
    </div>
  )
}
