import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Pencil, Trash2, Search } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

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

interface StudentsTableProps {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: () => void;
}

const getGrade = (percentage: number): { grade: string; color: string } => {
  if (percentage >= 90) return { grade: "A+", color: "bg-success text-success-foreground" };
  if (percentage >= 80) return { grade: "A", color: "bg-success text-success-foreground" };
  if (percentage >= 70) return { grade: "B", color: "bg-primary text-primary-foreground" };
  if (percentage >= 60) return { grade: "C", color: "bg-accent text-accent-foreground" };
  if (percentage >= 50) return { grade: "D", color: "bg-warning text-warning-foreground" };
  return { grade: "F", color: "bg-destructive text-destructive-foreground" };
};

const StudentsTable = ({ students, onEdit, onDelete }: StudentsTableProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.roll_number.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this student?")) return;

    try {
      const { error } = await supabase.from("students").delete().eq("id", id);

      if (error) throw error;
      toast.success("Student deleted successfully!");
      onDelete();
    } catch (error: any) {
      toast.error(error.message || "Failed to delete student");
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <CardTitle>Students Marksheet</CardTitle>
            <CardDescription>View and manage student performance records</CardDescription>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or roll number"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Roll No.</TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="text-center">Maths</TableHead>
                <TableHead className="text-center">DBMS</TableHead>
                <TableHead className="text-center">OS</TableHead>
                <TableHead className="text-center">DAA</TableHead>
                <TableHead className="text-center">Network</TableHead>
                <TableHead className="text-center">Total</TableHead>
                <TableHead className="text-center">%</TableHead>
                <TableHead className="text-center">Grade</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={11} className="text-center text-muted-foreground">
                    No students found
                  </TableCell>
                </TableRow>
              ) : (
                filteredStudents.map((student) => {
                  const total =
                    (student.maths_marks || 0) +
                    (student.dbms_marks || 0) +
                    (student.os_marks || 0) +
                    (student.daa_marks || 0) +
                    (student.network_marks || 0);
                  const percentage = (total / 500) * 100;
                  const { grade, color } = getGrade(percentage);

                  return (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium">{student.roll_number}</TableCell>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell className="text-center">{student.maths_marks || 0}</TableCell>
                      <TableCell className="text-center">{student.dbms_marks || 0}</TableCell>
                      <TableCell className="text-center">{student.os_marks || 0}</TableCell>
                      <TableCell className="text-center">{student.daa_marks || 0}</TableCell>
                      <TableCell className="text-center">{student.network_marks || 0}</TableCell>
                      <TableCell className="text-center font-semibold">{total}/500</TableCell>
                      <TableCell className="text-center font-semibold">{percentage.toFixed(1)}%</TableCell>
                      <TableCell className="text-center">
                        <Badge className={color}>{grade}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => onEdit(student)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="icon"
                            onClick={() => handleDelete(student.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default StudentsTable;
