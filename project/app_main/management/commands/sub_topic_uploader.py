import os.path
import numpy as np
import pandas as pd
from django.core.management import BaseCommand
from app_main.models import SubTopic
from app_home.models import Topic


class Command(BaseCommand):
    def add_arguments(self, parser):
        parser.add_argument(
            '-f',
            '--file',
            type=str,
            help="please enter the path where the csv file is stored of "
                 "sub topic details"
        )

    def handle(self, *args, **options):
        filepath = options['file']
        df = pd.read_csv(filepath, dtype=str)
        # df.fillna('', inplace=True)
        str_cols = df.select_dtypes(include='object').columns
        df[str_cols] = df[str_cols].fillna('')

        for _, row in df.iterrows():
            # get or create Topic
            # print(row['topic_id'])
            # print(row['question'])
            # print(row['answer'])
            # print(row['option'])
            # print(row['note'])
            topic, _ = Topic.objects.get_or_create(
                name=row['topic_name']
            )

            subtopic, created = SubTopic.objects.update_or_create(
                topic_id=topic,   # 👈 direct FK id
                question=row['question'],
                defaults={
                    'answer': row['answer'],
                    'option': row['option'],
                    'note': row['note'],
                }
            )

            if created:
                self.stdout.write(self.style.SUCCESS(
                    f"Created SubTopic: {subtopic.question}"
                ))
            else:
                self.stdout.write(self.style.WARNING(
                    f"Updated SubTopic: {subtopic.question}"
                ))



# python manage.py sub_topic_uploader -f C:/dev/htdocs/simple_study/simple_study_container/data/sub_topic_soc_short.csv
# python manage.py sub_topic_uploader -f C:/dev/htdocs/simple_study/simple_study_container/data/hindi_to_english_animals.csv
# python manage.py sub_topic_uploader -f C:/dev/htdocs/simple_study/simple_study_container/data/hindi_to_english_color.csv
# python manage.py sub_topic_uploader -f C:/dev/htdocs/simple_study/simple_study_container/data/hindi_to_english_household_items.csv
# python manage.py sub_topic_uploader -f C:/dev/htdocs/simple_study/simple_study_container/data/hindi_to_english_vegetables.csv
