ALTER TABLE "Activity"
  DROP CONSTRAINT "Activity_weekday_check",
  ADD CONSTRAINT "Activity_weekday_check" CHECK (EXTRACT(ISODOW FROM "activityDate") BETWEEN 1 AND 6);
