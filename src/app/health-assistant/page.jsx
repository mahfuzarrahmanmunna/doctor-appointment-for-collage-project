"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Heart, Activity, Stethoscope, Brain, Send } from "lucide-react";
import { toast } from "sonner";
import DoctorCard from "../dashboard/patient/doctor-profile/components/doctorCard";
import DoctorsCard from "@/components/HomePage/DoctorsCard/DoctorsCard";

export default function HealthAssistantPage() {
    const [symptoms, setSymptoms] = useState("");
    const [analysis, setAnalysis] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [doctors, setDoctors] = useState([]);

    // Fetch all doctors from API
    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await fetch("/api/all-doctor");
                if (!res.ok) throw new Error("Failed to fetch doctors");
                const data = await res.json();
                setDoctors(data);
            } catch (err) {
                console.error(err);
                toast.error("Failed to load doctors.");
            }
        };
        fetchDoctors();
    }, []);

    const analyzeSymptoms = async () => {
        if (!symptoms.trim()) return toast.error("Please enter your symptoms before analyzing.");
        setIsAnalyzing(true);

        try {
            const res = await fetch("/api/ai/analysis", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ symptoms }),
            });

            const data = await res.json();
            const aiContent = JSON.parse(
                (data?.choices?.[0]?.message?.content || "").replace(/```(json)?/g, "").trim()
            );

            const parsedAnalysis = {
                condition: aiContent.condition || "Unknown condition",
                severity: aiContent.severity || "medium",
                confidence: aiContent.confidence || 0,
                symptoms: aiContent.symptoms
                    ? aiContent.symptoms.split(",").map((s) => s.trim())
                    : symptoms.split(",").map((s) => s.trim()),
                recommendations: aiContent.recommendations
                    ? aiContent.recommendations.split(",").map((r) => r.trim())
                    : ["Please provide specific symptoms for a proper analysis."],
                specialist: aiContent.recommended_specialist_department || ["General Doctor"],
            };

            // Match recommended doctors with fetched doctors safely
            const recommendedDoctors = doctors.filter((doctor) =>
                parsedAnalysis.specialist.some(
                    (dept) =>
                        typeof dept === "string" &&
                        typeof doctor.specialization === "string" &&
                        doctor.specialization.toLowerCase().includes(dept.toLowerCase())
                )
            );

            parsedAnalysis.recommendedDoctors = recommendedDoctors.length > 0 ? recommendedDoctors : null;

            console.log("Recommended Doctors:", recommendedDoctors); // Debug log
            setAnalysis(parsedAnalysis);
        } catch (err) {
            toast.error("Failed to analyze symptoms. Please try again.");
            console.error(err);
            setAnalysis({
                severity: "low",
                condition: "Could not analyze",
                confidence: 0,
                symptoms: symptoms.split(",").map((s) => s.trim()).filter((s) => s),
                recommendations: ["Please try again later."],
                specialist: ["General Doctor"],
                recommendedDoctors: null,
            });
        }

        setIsAnalyzing(false);
    };

    const getSeverityVariant = (severity) => {
        switch (severity) {
            case "high":
                return "destructive";
            case "medium":
                return "secondary";
            default:
                return "default";
        }
    };

    return (
        <div className="min-h-screen bg-background mt-32">
            {/* Symptom Input Section */}
            <div className="container mx-auto px-4 py-12 max-w-4xl space-y-8">
                <Card className="shadow-card border-0 bg-gradient-to-br from-card to-accent/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-2xl">
                            <Brain className="w-6 h-6 text-primary" />
                            Describe Your Symptoms
                        </CardTitle>
                        <CardDescription>
                            Tell us what you're experiencing. Be as detailed as possible for better analysis.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Textarea
                            placeholder="Example: I've had a persistent cough for 3 days..."
                            value={symptoms}
                            onChange={(e) => setSymptoms(e.target.value)}
                            className="min-h-[120px] border-primary/20 focus:border-primary transition-colors"
                        />
                        <Button
                            onClick={analyzeSymptoms}
                            disabled={!symptoms.trim() || isAnalyzing}
                            className="w-full"
                            size="lg"
                        >
                            {isAnalyzing ? (
                                <div className="flex items-center gap-2">
                                    <Activity className="w-4 h-4 animate-spin" />
                                    Analyzing Symptoms...
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <Send className="w-4 h-4" />
                                    Analyze Symptoms
                                </div>
                            )}
                        </Button>
                    </CardContent>
                </Card>

                {/* Analysis Results */}
                {analysis && (
                    <Card className="shadow-medical border border-primary/10">
                        <CardHeader>
                            <div className="flex items-center justify-between ">
                                <CardTitle className="flex items-center gap-2 ">
                                    <Activity className="w-6 h-6 text-primary" />
                                    AI Analysis Results
                                </CardTitle>
                                <Badge variant={getSeverityVariant(analysis.severity)} className={`capitalize `}>
                                    {analysis.severity} Priority
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="font-semibold text-lg mb-2 text-blue-500">Possible Condition</h3>
                                        <p className="text-2xl font-bold text-primary">{analysis.condition}</p>
                                        <p className="text-sm text-muted-foreground">
                                            Confidence: {analysis.confidence}%
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold mb-2">Identified Symptoms</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {analysis.symptoms.map((symptom, index) => (
                                                <Badge key={index} variant="secondary">
                                                    {symptom}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold mb-2 text-green-500">Recommended Specialist</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {analysis.specialist.map((spec, index) => (
                                                <Badge key={index} variant="outline" className="text-primary font-medium">
                                                    {spec}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-semibold mb-2 text-green-500">Recommendations</h4>
                                    <ul className="space-y-2">
                                        {analysis.recommendations.map((rec, index) => (
                                            <li key={index} className="flex items-start gap-2 text-sm">
                                                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                                                {rec}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Doctor Recommendations */}
                {analysis && (
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-center">Recommended Doctors</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {analysis.recommendedDoctors && analysis.recommendedDoctors.length > 0 ? (
                                analysis.recommendedDoctors.map((doctor, index) => (
                                    <DoctorsCard key={index} doctor={doctor} />
                                ))
                            ) : (
                                <p className="text-center col-span-3 text-muted-foreground">
                                    No doctor found for the analyzed condition.
                                </p>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
