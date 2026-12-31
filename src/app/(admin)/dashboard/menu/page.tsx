import { Suspense } from 'react'
import { getAdminMenu } from '@/db/admin-queries';
import { requireAdmin } from '@/lib/require-admin'
import MenuItemRow from './MenuItemRow'
import AddItemForm from './AddItemForm'

export const metadata = { title: 'Menu | Dashboard' }

export default function AdminMenuPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Menu</h1>
      <p className="mt-2 text-sm text-slate-600">
        Edit a dish and press <strong>Save</strong> on that dish. The live menu updates straight away.
      </p>
      <Suspense fallback={<p className="mt-8 text-sm text-slate-500">Loading menu…</p>}>
        <MenuEditor />
      </Suspense>
    </div>
  )
}

async function MenuEditor() {
  await requireAdmin()
  const categories = await getAdminMenu()

  return (
    <>
      <nav aria-label="Sections" className="mt-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <a
            key={c.id}
            href={`#${c.slug}`}
            className="rounded-full bg-white px-3 py-1 text-xs text-slate-600 shadow-sm transition hover:text-[#ee7125]"
          >
            {c.navLabel}
          </a>
        ))}
      </nav>

      <div className="mt-10 space-y-14">
        {categories.map((c) => {
          const subgroups = [...new Set(c.items.map((i) => i.subgroup).filter((s): s is string => !!s))]
          return (
            <section key={c.id} id={c.slug} className="scroll-mt-6">
              <h2 className="text-lg font-semibold">{c.title}</h2>
              <div className="mt-4 space-y-3">
                {c.items.map((item) => (
                  <div key={item.id}>
                    {item.subgroup && (
                      <p className="mb-1 mt-3 text-xs text-slate-500">{item.subgroup}</p>
                    )}
                    <MenuItemRow
                      item={{
                        id: item.id,
                        name: item.name,
                        pricePence: item.pricePence,
                        note: item.note,
                        includes: item.includes,
                        soldOut: item.soldOut,
                      }}
                      showIncludes={c.layout === 'cards'}
                    />
                  </div>
                ))}
                <AddItemForm categoryId={c.id} subgroups={subgroups} />
              </div>
            </section>
          )
        })}
      </div>
    </>
  )
}
