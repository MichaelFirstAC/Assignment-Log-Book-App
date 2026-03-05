"use client";

import { useEffect, useMemo, useState } from "react";

type AssignmentStatus = "pending" | "in-progress" | "completed";

type Assignment = {
  id: number;
  title: string;
  course: string;
  description: string;
  dueDate: string;
  status: AssignmentStatus;
  createdAt: string;
  updatedAt: string;
};

type AssignmentForm = {
  title: string;
  course: string;
  description: string;
  dueDate: string;
  status: AssignmentStatus;
};

const emptyForm: AssignmentForm = {
  title: "",
  course: "",
  description: "",
  dueDate: "",
  status: "pending",
};

const toInputDateTimeValue = (iso: string): string => {
  if (!iso) {
    return "";
  }

  const date = new Date(iso);
  const tzOffsetMs = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - tzOffsetMs).toISOString().slice(0, 16);
};

const toIsoDate = (dateTimeLocal: string): string => {
  return new Date(dateTimeLocal).toISOString();
};

export default function Home() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [createForm, setCreateForm] = useState<AssignmentForm>(emptyForm);
  const [editForm, setEditForm] = useState<AssignmentForm>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const selectedAssignment = useMemo(
    () => assignments.find((assignment) => assignment.id === selectedId) ?? null,
    [assignments, selectedId],
  );

  const fetchAssignments = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/assignments", { cache: "no-store" });
      const data = (await response.json()) as Assignment[];

      if (!response.ok) {
        throw new Error("Failed to fetch assignments");
      }

      setAssignments(data);

      if (data.length === 0) {
        setSelectedId(null);
        return;
      }

      if (!data.some((assignment) => assignment.id === selectedId)) {
        const firstId = data[0]?.id;
        if (firstId) {
          setSelectedId(firstId);
        }
      }
    } catch (fetchError) {
      setError(fetchError instanceof Error ? fetchError.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchAssignments();
  }, []);

  useEffect(() => {
    if (!selectedAssignment) {
      setEditForm(emptyForm);
      return;
    }

    setEditForm({
      title: selectedAssignment.title,
      course: selectedAssignment.course,
      description: selectedAssignment.description,
      dueDate: toInputDateTimeValue(selectedAssignment.dueDate),
      status: selectedAssignment.status,
    });
  }, [selectedAssignment]);

  const createAssignment = async () => {
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...createForm,
          dueDate: toIsoDate(createForm.dueDate),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const details = Array.isArray(data.details) ? data.details.join(" ") : "";
        throw new Error(`Create failed. ${details}`.trim());
      }

      setCreateForm(emptyForm);
      setMessage("Assignment created.");
      await fetchAssignments();
      setSelectedId((data as Assignment).id);
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : "Unknown error");
    }
  };

  const updateAssignment = async () => {
    if (!selectedAssignment) {
      return;
    }

    setMessage("");
    setError("");

    try {
      const response = await fetch(`/api/assignments/${selectedAssignment.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...editForm,
          dueDate: toIsoDate(editForm.dueDate),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const details = Array.isArray(data.details) ? data.details.join(" ") : "";
        throw new Error(`Update failed. ${details}`.trim());
      }

      setMessage("Assignment updated.");
      await fetchAssignments();
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Unknown error");
    }
  };

  const removeAssignment = async () => {
    if (!selectedAssignment) {
      return;
    }

    setMessage("");
    setError("");

    try {
      const response = await fetch(`/api/assignments/${selectedAssignment.id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error((data.error as string) ?? "Delete failed");
      }

      setMessage("Assignment deleted.");
      await fetchAssignments();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Unknown error");
    }
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">YourName Assignment Log Book App</h1>
        <a className="text-sm underline" href="/api-docs">
          API Docs
        </a>
      </div>

      {message ? <p className="mb-3 text-sm text-green-700">{message}</p> : null}
      {error ? <p className="mb-3 text-sm text-red-700">{error}</p> : null}

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded border p-4">
          <h2 className="mb-3 text-lg font-semibold">Assignments List</h2>
          <button
            className="mb-3 rounded border px-3 py-1 text-sm"
            onClick={() => void fetchAssignments()}
            type="button"
          >
            Refresh
          </button>
          {loading ? <p className="text-sm">Loading...</p> : null}
          {assignments.length === 0 && !loading ? <p className="text-sm">No assignments yet.</p> : null}
          <ul className="space-y-2">
            {assignments.map((assignment) => (
              <li key={assignment.id}>
                <button
                  className={`w-full rounded border p-2 text-left text-sm ${
                    selectedId === assignment.id ? "border-foreground font-semibold" : ""
                  }`}
                  onClick={() => setSelectedId(assignment.id)}
                  type="button"
                >
                  #{assignment.id} - {assignment.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded border p-4">
          <h2 className="mb-3 text-lg font-semibold">New Assignment Entry</h2>
          <FormFields form={createForm} setForm={setCreateForm} />
          <button className="mt-3 rounded border px-3 py-2 text-sm" onClick={() => void createAssignment()} type="button">
            Create Assignment
          </button>
        </div>
      </section>

      <section className="mt-6 rounded border p-4">
        <h2 className="mb-3 text-lg font-semibold">Assignment Detail</h2>
        {!selectedAssignment ? (
          <p className="text-sm">Select an assignment from the list.</p>
        ) : (
          <div className="space-y-4">
            <div className="text-sm">
              <p>
                <span className="font-semibold">ID:</span> {selectedAssignment.id}
              </p>
              <p>
                <span className="font-semibold">Created At:</span> {new Date(selectedAssignment.createdAt).toLocaleString()}
              </p>
              <p>
                <span className="font-semibold">Updated At:</span> {new Date(selectedAssignment.updatedAt).toLocaleString()}
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-base font-semibold">Update Assignment</h3>
              <FormFields form={editForm} setForm={setEditForm} />
              <div className="mt-3 flex gap-2">
                <button className="rounded border px-3 py-2 text-sm" onClick={() => void updateAssignment()} type="button">
                  Update Assignment
                </button>
                <button className="rounded border px-3 py-2 text-sm" onClick={() => void removeAssignment()} type="button">
                  Delete Assignment
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

function FormFields({
  form,
  setForm,
}: {
  form: AssignmentForm;
  setForm: React.Dispatch<React.SetStateAction<AssignmentForm>>;
}) {
  return (
    <div className="grid gap-2">
      <input
        className="rounded border px-3 py-2 text-sm"
        placeholder="Title"
        value={form.title}
        onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
      />
      <input
        className="rounded border px-3 py-2 text-sm"
        placeholder="Course"
        value={form.course}
        onChange={(event) => setForm((prev) => ({ ...prev, course: event.target.value }))}
      />
      <textarea
        className="rounded border px-3 py-2 text-sm"
        placeholder="Description"
        value={form.description}
        onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
      />
      <input
        className="rounded border px-3 py-2 text-sm"
        type="datetime-local"
        value={form.dueDate}
        onChange={(event) => setForm((prev) => ({ ...prev, dueDate: event.target.value }))}
      />
      <select
        className="rounded border px-3 py-2 text-sm"
        value={form.status}
        onChange={(event) =>
          setForm((prev) => ({
            ...prev,
            status: event.target.value as AssignmentStatus,
          }))
        }
      >
        <option value="pending">pending</option>
        <option value="in-progress">in-progress</option>
        <option value="completed">completed</option>
      </select>
    </div>
  );
}
