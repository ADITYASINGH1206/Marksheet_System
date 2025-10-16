import { useEffect, useState } from "react";
import Header from "@/components/Header";
import StudentForm from "@/components/StudentForm";
import StudentsTable from "@/components/StudentsTable";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Student {
  id: string;
  name: string;
  roll_number: string;
  maths_marks: number;
  dbms_marks: number;
  os_marks: number;
  daa_marks: number;
  network_marks: number;
}

const Index = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchStudents = async () => {
    try {
      const { data, error } = await supabase
        .from("students")
        .select("*")
        .order("roll_number");

      if (error) throw error;
      setStudents(data || []);
    } catch (error: any) {
      toast.error(error.message || "Failed to fetch students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleFormSuccess = () => {
    fetchStudents();
    setEditStudent(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <StudentForm
            onSuccess={handleFormSuccess}
            editStudent={editStudent}
            onCancel={() => setEditStudent(null)}
          />
          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading students...</p>
            </div>
          ) : (
            <StudentsTable
              students={students}
              onEdit={setEditStudent}
              onDelete={fetchStudents}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;
