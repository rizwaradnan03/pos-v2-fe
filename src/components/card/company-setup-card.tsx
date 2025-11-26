import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ISCompanySetup } from "@/interfaces/api/company-setup-api-interface"
import { ArrowRight, MapPin, Briefcase } from "lucide-react"
import { Link, useLocation } from "react-router-dom"

export const CompanySetupCard = ({ type, company }: { type: "management", company: ISCompanySetup }) => {
    const {pathname} = useLocation()

    const getRedirectTo = (): string => {
        if(type == "management"){
            return pathname + "/" + company.id + "/academic-year"
        }

        return "#"
    }

    return (
        <Link key={company.id} to={getRedirectTo()} className="group block">
            <Card className="h-full transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:scale-105 cursor-pointer border-2 border-transparent hover:border-primary/30 bg-white/80 backdrop-blur-sm relative overflow-hidden">
                <div
                    className={`absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-400 opacity-5 group-hover:opacity-10 transition-opacity duration-300`}
                />

                <CardHeader className="pb-4 relative z-10">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                            <div
                                className={`p-3 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                            >
                                <span className="text-xl">🏫</span>
                            </div>
                            <div>
                                <CardTitle className="text-xl text-card-foreground group-hover:text-primary transition-colors duration-300 font-bold">
                                    {company.name}
                                </CardTitle>
                            </div>
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-2 group-hover:scale-110 transition-all duration-300" />
                    </div>
                </CardHeader>

                <CardContent className="pt-0 relative z-10">
                    <CardDescription className="text-muted-foreground mb-6 line-clamp-2 text-base leading-relaxed">
                        {company.address}
                    </CardDescription>

                    <div className="space-y-3">
                        <div className="flex items-center gap-3 p-2 rounded-lg bg-gradient-to-r from-blue-50 to-cyan-50 group-hover:from-blue-100 group-hover:to-cyan-100 transition-colors duration-300">
                            <Briefcase className="h-4 w-4 text-primary" />
                            <span className="text-sm text-muted-foreground">Latitude:</span>
                            <span className="font-semibold text-card-foreground ml-auto">{company.latitude}</span>
                        </div>
                        <div className="flex items-center gap-3 p-2 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 group-hover:from-purple-100 group-hover:to-pink-100 transition-colors duration-300">
                            <MapPin className="h-4 w-4 text-accent" />
                            <span className="text-sm text-muted-foreground">Longitude:</span>
                            <span className="font-semibold text-card-foreground ml-auto">{company.longitude}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
