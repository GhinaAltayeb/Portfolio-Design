import React from 'react'
import recentWorks from '@/assets/recentWorks.png'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import RecentWorksCard from '@/component/Cards/RecentWorksCard'
import recentWork1 from '@/assets/recentWork1.png'
import recentWork2 from '@/assets/recentWork2.png'
import recentWork3 from '@/assets/recentWork3.png'
function RecentWorks() {
    const tabs = ["All", "UI", "UX", "Web Design"]
    return (
        <section
            className={`px-12 md:px-29 py-64 bg-primary relative z-2000`}
            style={{ backgroundImage: `url(${recentWorks})` }}
        >
            <h3 className='mb-4'>
                My recent
                <span> works</span>
            </h3>
            <Tabs className='flex flex-col max-md:gap-y-20' defaultValue="All">
                <TabsList className="flex flex-wrap gap-4 justify-start bg-transparent! mb-12">
                    {tabs.map((value, i) => (
                        <TabsTrigger
                            key={i}
                            className="tabs "
                            value={value}
                        >
                            {value}
                        </TabsTrigger>
                    ))}
                </TabsList>
                <TabsContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-12" value="All">
                    <RecentWorksCard image={recentWork1} />
                    <RecentWorksCard image={recentWork2} />
                    <RecentWorksCard image={recentWork3} />
                </TabsContent>
                <TabsContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-12" value="UI">
                    <RecentWorksCard image={recentWork1} />
                    <RecentWorksCard image={recentWork2} />
                    <RecentWorksCard image={recentWork3} />
                </TabsContent>
                <TabsContent value="UX">Change your password here.</TabsContent>
            </Tabs>
        </section>
    )
}

export default RecentWorks