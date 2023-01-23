using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Configuration;
using Amazon.S3.IO;
using Amazon.S3;
using Amazon.S3.Model;

namespace Infrastructure
{

    public class AmazonS3Proxy
    {
        string aws_accesskey = "";
        string aws_secret_accesskey = "";
        string aws_bucket_name = "";
        string paris_environment = "";

        public AmazonS3Proxy(string init_paris_environment)
        {

            this.paris_environment = init_paris_environment;
            string key = "";
            AppSettingsReader asr = new AppSettingsReader();

            try
            {
                key = "aws_accesskey";
                this.aws_accesskey = asr.GetValue(key, typeof(string)).ToString();
            }
            catch (Exception ex)
            { }

            try
            {
                key = "aws_secret_accesskey";
                this.aws_secret_accesskey = asr.GetValue(key, typeof(string)).ToString();
            }
            catch (Exception ex)
            { }

            try
            {
                key = "aws_bucket_name";
                this.aws_bucket_name = asr.GetValue(key, typeof(string)).ToString();
            }
            catch (Exception ex)
            { }

        }

        public bool check_for_object_existence(string object_name)
        {
            Amazon.S3.AmazonS3Client client = new Amazon.S3.AmazonS3Client(aws_accesskey, aws_secret_accesskey, Amazon.RegionEndpoint.USWest2);

            try
            {

                Amazon.S3.Model.GetObjectMetadataRequest object_metadata_request = new Amazon.S3.Model.GetObjectMetadataRequest();
                object_metadata_request.BucketName = aws_bucket_name;
                object_metadata_request.Key = object_name;

                var response = client.GetObjectMetadata(object_metadata_request);

                return true;
            }

            catch (Amazon.S3.AmazonS3Exception ex)
            {
                    return false;
            }

        }

        public System.IO.MemoryStream get_aws_file(string filename)
        {
            Amazon.S3.AmazonS3Client client = new Amazon.S3.AmazonS3Client(aws_accesskey, aws_secret_accesskey, Amazon.RegionEndpoint.USWest2);

            Amazon.S3.Model.GetObjectResponse response = client.GetObject(aws_bucket_name, filename);
            System.IO.MemoryStream memoryStream = new System.IO.MemoryStream();


            using (System.IO.Stream responseStream = response.ResponseStream)
            {
                responseStream.CopyTo(memoryStream);
            }


            return memoryStream;

        }

        public void copy_asr_message_file(string source_file, string aws_directory_name)
        {
            Amazon.S3.AmazonS3Client client = new Amazon.S3.AmazonS3Client(aws_accesskey, aws_secret_accesskey, Amazon.RegionEndpoint.USWest2);
            S3DirectoryInfo directory_inf = new S3DirectoryInfo(client, aws_bucket_name, aws_directory_name);
            if (!directory_inf.Exists)
            {
                directory_inf.Create();
            }

            System.IO.FileInfo fi = new System.IO.FileInfo(source_file);

            var aws_directory_and_file_name = aws_directory_name + System.IO.Path.GetFileName(source_file);


            S3FileInfo s3fi = new S3FileInfo(client, aws_bucket_name, aws_directory_and_file_name);
            if (!s3fi.Exists)
            {
                using (var s3stream = s3fi.Create())
                {
                    fi.OpenRead().CopyTo(s3stream);
                }
            }
            else
            {
                s3fi.Delete();
            }

        }


    }


}
