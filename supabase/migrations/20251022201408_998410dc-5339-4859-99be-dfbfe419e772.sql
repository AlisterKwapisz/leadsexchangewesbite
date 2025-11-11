-- Make elements column nullable since element selection was removed
ALTER TABLE article_generations ALTER COLUMN elements DROP NOT NULL;